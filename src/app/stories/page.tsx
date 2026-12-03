import type { Metadata } from "next";
import { getAllStories } from "@/lib/media";
import { StoryGalleryClient } from "@/components/StoryGalleryClient";

export const metadata: Metadata = {
  title: "Visual Stories",
  description:
    "Sequenced photo essays spanning landscape, nature, architecture, and quiet portraits.",
};

export default function StoriesPage() {
  const stories = getAllStories();

  return (
    <div className="min-h-screen bg-obsidian pb-28 pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <header className="mb-14 max-w-3xl space-y-4">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-tungsten">
            Archive · Photo Essays
          </p>
          <h1 className="font-serif text-5xl font-light tracking-[0.02em] text-ivory sm:text-6xl">
            Visual Stories
          </h1>
          <p className="text-base font-light leading-relaxed text-muted md:text-lg">
            Photographs arranged as short sequences rather than isolated files —
            spanning landscapes, fog-bound nature, architectural geometry, and
            fleeting human moments.
          </p>
        </header>

        <StoryGalleryClient stories={stories} />
      </div>
    </div>
  );
}
