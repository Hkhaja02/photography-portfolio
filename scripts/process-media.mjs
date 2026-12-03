import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import exifr from "exifr";

const ROOT = process.cwd();
const STORIES_DIR = path.join(ROOT, "content", "stories");
const REELS_FILE = path.join(ROOT, "content", "reels", "reels.json");
const PUBLIC_MEDIA_DIR = path.join(ROOT, "public", "media", "stories");
const GENERATED_DIR = path.join(ROOT, "src", "generated");
const MANIFEST_PATH = path.join(GENERATED_DIR, "media-manifest.json");
const CACHE_PATH = path.join(ROOT, ".media-cache.json");

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"]);
const TARGET_WIDTHS = [800, 1600, 2400];

function formatShutterSpeed(exposureTime) {
  if (!exposureTime || typeof exposureTime !== "number" || exposureTime <= 0) {
    return undefined;
  }
  if (exposureTime >= 1) {
    return `${Number(exposureTime.toFixed(1))}s`;
  }
  const denom = Math.round(1 / exposureTime);
  return `1/${denom}s`;
}

function cleanString(val) {
  if (!val || typeof val !== "string") return undefined;
  const trimmed = val.trim().replace(/\0/g, "");
  return trimmed.length > 0 ? trimmed : undefined;
}

async function extractExif(filePath) {
  try {
    const data = await exifr.parse(filePath, {
      pick: [
        "Make",
        "Model",
        "LensModel",
        "FocalLength",
        "FNumber",
        "ExposureTime",
        "ISO",
        "DateTimeOriginal",
      ],
    });
    if (!data) return null;

    const camera = cleanString(data.Model);
    const lens = cleanString(data.LensModel);
    const focalLength =
      typeof data.FocalLength === "number" && data.FocalLength > 0
        ? `${Math.round(data.FocalLength)}mm`
        : undefined;
    const aperture =
      typeof data.FNumber === "number" && data.FNumber > 0
        ? `f/${Number(data.FNumber.toFixed(1))}`
        : undefined;
    const shutterSpeed = formatShutterSpeed(data.ExposureTime);
    const iso =
      typeof data.ISO === "number" && data.ISO > 0 ? `ISO ${data.ISO}` : undefined;
    const dateTaken =
      data.DateTimeOriginal instanceof Date && !Number.isNaN(data.DateTimeOriginal.getTime())
        ? data.DateTimeOriginal.toISOString().slice(0, 10)
        : undefined;

    if (!camera && !lens && !focalLength && !aperture && !shutterSpeed && !iso) {
      return null;
    }

    return {
      camera,
      lens,
      focalLength,
      aperture,
      shutterSpeed,
      iso,
      dateTaken,
    };
  } catch {
    return null;
  }
}

async function loadCache() {
  try {
    const raw = await fs.readFile(CACHE_PATH, "utf8");
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

async function fileExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function processImage(storySlug, filename, sourcePath, cache) {
  const stat = await fs.stat(sourcePath);
  const cacheKey = `${storySlug}/${filename}`;
  const sig = `${stat.size}:${Math.floor(stat.mtimeMs)}`;
  const stem = path.parse(filename).name.replace(/[^a-zA-Z0-9_-]/g, "-").toLowerCase();
  const outDir = path.join(PUBLIC_MEDIA_DIR, storySlug);
  await fs.mkdir(outDir, { recursive: true });

  const cached = cache[cacheKey];
  if (cached && cached.sig === sig) {
    // Verify at least the fallback webp still exists
    const fallbackFile = path.join(ROOT, "public", cached.result.fallbackSrc.replace(/^\//, ""));
    if (await fileExists(fallbackFile)) {
      return cached.result;
    }
  }

  const baseImage = sharp(sourcePath).rotate(); // auto-orient from EXIF
  const metadata = await baseImage.metadata();
  const origWidth = metadata.width || 1600;
  const origHeight = metadata.height || 1067;

  const widths = Array.from(
    new Set(
      TARGET_WIDTHS.map((w) => Math.min(w, origWidth)).filter((w) => w >= 400)
    )
  ).sort((a, b) => a - b);

  if (widths.length === 0) {
    widths.push(origWidth);
  }

  const avifSources = [];
  const webpSources = [];

  for (const w of widths) {
    const avifName = `${stem}-${w}w.avif`;
    const webpName = `${stem}-${w}w.webp`;
    const avifOut = path.join(outDir, avifName);
    const webpOut = path.join(outDir, webpName);

    const resized = sharp(sourcePath).rotate().resize({
      width: w,
      withoutEnlargement: true,
    });

    await Promise.all([
      resized
        .clone()
        .avif({ quality: 68, effort: 1 })
        .toFile(avifOut),
      resized
        .clone()
        .webp({ quality: 82, effort: 3 })
        .toFile(webpOut),
    ]);

    avifSources.push({ width: w, src: `/media/stories/${storySlug}/${avifName}` });
    webpSources.push({ width: w, src: `/media/stories/${storySlug}/${webpName}` });
  }

  const blurBuf = await sharp(sourcePath)
    .rotate()
    .resize({ width: 24 })
    .webp({ quality: 40 })
    .toBuffer();
  const blurDataUrl = `data:image/webp;base64,${blurBuf.toString("base64")}`;

  const exif = await extractExif(sourcePath);

  const result = {
    id: stem,
    filename,
    width: origWidth,
    height: origHeight,
    aspectRatio: Number((origWidth / origHeight).toFixed(4)),
    orientation:
      origWidth > origHeight * 1.05
        ? "landscape"
        : origHeight > origWidth * 1.05
          ? "portrait"
          : "square",
    blurDataUrl,
    avifSrcSet: avifSources.map((s) => `${s.src} ${s.width}w`).join(", "),
    webpSrcSet: webpSources.map((s) => `${s.src} ${s.width}w`).join(", "),
    fallbackSrc: webpSources[webpSources.length - 1].src,
    exif,
  };

  cache[cacheKey] = { sig, result };
  return result;
}

async function main() {
  const start = Date.now();
  await fs.mkdir(PUBLIC_MEDIA_DIR, { recursive: true });
  await fs.mkdir(GENERATED_DIR, { recursive: true });

  const cache = await loadCache();
  const stories = [];

  let storyDirs = [];
  try {
    const entries = await fs.readdir(STORIES_DIR, { withFileTypes: true });
    storyDirs = entries
      .filter((e) => e.isDirectory())
      .map((e) => e.name)
      .sort();
  } catch {
    storyDirs = [];
  }

  for (const dirName of storyDirs) {
    const storyDir = path.join(STORIES_DIR, dirName);
    const metaPath = path.join(storyDir, "story.json");
    if (!(await fileExists(metaPath))) {
      console.warn(`[process-media] Skipping ${dirName}: missing story.json`);
      continue;
    }

    const meta = JSON.parse(await fs.readFile(metaPath, "utf8"));
    const slug = meta.slug || dirName.replace(/^\d+-/, "");

    const dirFiles = (await fs.readdir(storyDir))
      .filter((f) => IMAGE_EXTENSIONS.has(path.extname(f).toLowerCase()))
      .sort();

    const frameMetaByFile = new Map();
    if (Array.isArray(meta.frames)) {
      for (const fm of meta.frames) {
        if (fm && fm.file) {
          frameMetaByFile.set(fm.file, fm);
        }
      }
    }

    const frames = [];
    for (let i = 0; i < dirFiles.length; i++) {
      const file = dirFiles[i];
      const processed = await processImage(
        slug,
        file,
        path.join(storyDir, file),
        cache
      );
      const extra = frameMetaByFile.get(file) || {};
      frames.push({
        ...processed,
        index: i + 1,
        caption: extra.caption || undefined,
        filmNote: extra.filmNote || undefined,
        layout: extra.layout || (processed.orientation === "portrait" ? "pair" : "wide"),
        overrideExif: extra.exif || undefined,
      });
    }

    if (frames.length === 0) {
      console.warn(`[process-media] Skipping ${dirName}: no images found`);
      continue;
    }

    const coverFrame =
      frames.find((f) => f.filename === meta.coverImage) || frames[0];

    stories.push({
      slug,
      order: typeof meta.order === "number" ? meta.order : stories.length + 1,
      title: meta.title || slug,
      subtitle: meta.subtitle || "",
      category: meta.category || "Landscape",
      location: meta.location || "",
      year: meta.year || new Date().getFullYear().toString(),
      featured: Boolean(meta.featured),
      directorNote: meta.directorNote || "",
      filmStockOrCamera: meta.filmStockOrCamera || "",
      coverFrame,
      frameCount: frames.length,
      frames,
    });
  }

  stories.sort((a, b) => a.order - b.order);

  let reels = [];
  if (await fileExists(REELS_FILE)) {
    reels = JSON.parse(await fs.readFile(REELS_FILE, "utf8"));
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    stories,
    reels,
  };

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  await fs.writeFile(CACHE_PATH, JSON.stringify(cache, null, 2));

  const totalFrames = stories.reduce((sum, s) => sum + s.frameCount, 0);
  console.log(
    `[process-media] Processed ${stories.length} stories (${totalFrames} frames) and ${reels.length} reels in ${((Date.now() - start) / 1000).toFixed(2)}s`
  );
}

main().catch((err) => {
  console.error("[process-media] Failed:", err);
  process.exit(1);
});
