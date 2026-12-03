export type StoryCategory = "Landscape" | "Nature" | "Architecture" | "Portraits";

export interface ExifData {
  camera?: string;
  lens?: string;
  focalLength?: string;
  aperture?: string;
  shutterSpeed?: string;
  iso?: string;
  dateTaken?: string;
}

export interface StoryFrame {
  id: string;
  filename: string;
  index: number;
  width: number;
  height: number;
  aspectRatio: number;
  orientation: "landscape" | "portrait" | "square";
  blurDataUrl: string;
  avifSrcSet: string;
  webpSrcSet: string;
  fallbackSrc: string;
  exif: ExifData | null;
  caption?: string;
  filmNote?: string;
  layout?: "wide" | "full" | "pair";
  overrideExif?: string;
}

export interface Story {
  slug: string;
  order: number;
  title: string;
  subtitle: string;
  category: StoryCategory;
  location: string;
  year: string;
  featured: boolean;
  directorNote: string;
  filmStockOrCamera: string;
  coverFrame: StoryFrame;
  frameCount: number;
  frames: StoryFrame[];
}

export interface Reel {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  location: string;
  duration: string;
  aspectRatio: string;
  provider: "youtube" | "vimeo" | "local";
  videoId?: string;
  src?: string;
  poster?: string;
  directorNote: string;
  role?: string;
  featured?: boolean;
}

export interface MediaManifest {
  generatedAt: string;
  stories: Story[];
  reels: Reel[];
}
