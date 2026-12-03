import manifestJson from "@/generated/media-manifest.json";
import type { ExifData, MediaManifest, Reel, Story, StoryFrame } from "@/types/media";

const manifest = manifestJson as MediaManifest;

export function getAllStories(): Story[] {
  return manifest.stories;
}

export function getFeaturedStories(): Story[] {
  return manifest.stories.filter((s) => s.featured);
}

export function getStoryBySlug(slug: string): Story | undefined {
  return manifest.stories.find((s) => s.slug === slug);
}

export function getAdjacentStories(slug: string): {
  prev: Story | null;
  next: Story | null;
} {
  const stories = manifest.stories;
  const idx = stories.findIndex((s) => s.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? stories[idx - 1] : stories[stories.length - 1],
    next: idx < stories.length - 1 ? stories[idx + 1] : stories[0],
  };
}

export function getAllReels(): Reel[] {
  return manifest.reels;
}

export function getFeaturedReel(): Reel | undefined {
  return manifest.reels.find((r) => r.featured) || manifest.reels[0];
}

export function formatExifLine(frame: StoryFrame): string | null {
  if (frame.overrideExif) return frame.overrideExif;
  const e: ExifData | null = frame.exif;
  if (!e) return null;
  const parts = [
    e.camera,
    e.focalLength,
    e.aperture,
    e.shutterSpeed,
    e.iso,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(" · ") : null;
}
