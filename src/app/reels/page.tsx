import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { getAllReels } from "@/lib/media";
import { siteConfig } from "@/config/site";
import { ReelPlayer } from "@/components/ReelPlayer";

export const metadata: Metadata = {
  title: "Motion & Reels",
  description:
    "Short films, visual travel essays, and motion studies by Hamza Khaja.",
};

export default function ReelsPage() {
  const reels = getAllReels();

  return (
    <div className="min-h-screen bg-obsidian pb-28 pt-32 md:pt-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <header className="mb-16 flex flex-col justify-between gap-6 border-b border-hairline pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-tungsten">
              Theater · Moving Image
            </p>
            <h1 className="font-serif text-5xl font-light tracking-[0.02em] text-ivory sm:text-6xl">
              Motion &amp; Reels
            </h1>
            <p className="text-base font-light leading-relaxed text-muted md:text-lg">
              Short films and visual travel journals exploring rhythm, sound,
              and light in motion.
            </p>
          </div>

          <a
            href={siteConfig.youtubeChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-ivory/80 transition-colors hover:text-tungsten"
          >
            <span>YouTube Channel</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </header>

        <div className="space-y-24">
          {reels.map((reel) => (
            <ReelPlayer key={reel.id} reel={reel} />
          ))}
        </div>
      </div>
    </div>
  );
}
