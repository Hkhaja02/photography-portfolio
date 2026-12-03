"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Reel } from "@/types/media";

interface ReelPlayerProps {
  reel: Reel;
}

export function ReelPlayer({ reel }: ReelPlayerProps) {
  const [playing, setPlaying] = useState(false);

  const posterUrl =
    reel.poster ||
    (reel.provider === "youtube" && reel.videoId
      ? `https://i.ytimg.com/vi/${reel.videoId}/maxresdefault.jpg`
      : undefined);

  const embedUrl =
    reel.provider === "youtube" && reel.videoId
      ? `https://www.youtube-nocookie.com/embed/${reel.videoId}?autoplay=1&rel=0&modestbranding=1&color=white`
      : reel.provider === "vimeo" && reel.videoId
        ? `https://player.vimeo.com/video/${reel.videoId}?autoplay=1&title=0&byline=0&portrait=0`
        : null;

  return (
    <div className="space-y-6">
      <div className="relative aspect-video w-full overflow-hidden border border-hairline bg-surface shadow-2xl">
        {playing ? (
          reel.provider === "local" && reel.src ? (
            <video
              src={reel.src}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-cover"
            />
          ) : embedUrl ? (
            <iframe
              src={embedUrl}
              title={reel.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : null
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group relative flex h-full w-full items-center justify-center overflow-hidden bg-surface text-left focus:outline-none focus:ring-1 focus:ring-tungsten"
            aria-label={`Play ${reel.title}`}
          >
            {posterUrl && (
              <img
                src={posterUrl}
                alt={reel.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/30 to-obsidian/35 transition-opacity duration-500 group-hover:opacity-75" />

            {/* Play button */}
            <div className="relative z-10 flex flex-col items-center gap-4">
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-ivory/40 bg-obsidian/65 text-ivory backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-tungsten group-hover:text-tungsten">
                <Play className="h-7 w-7 translate-x-[2px] fill-current" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-ivory/85">
                Screen Film
              </span>
            </div>

            {/* Corner cinema markers */}
            <div className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.22em] uppercase text-ivory/75">
              {reel.aspectRatio} · {reel.duration}
            </div>
            <div className="absolute bottom-5 right-5 font-mono text-[10px] tracking-[0.22em] uppercase text-tungsten">
              {reel.location} · {reel.year}
            </div>
          </button>
        )}
      </div>

      {/* Film notes */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="space-y-2 md:col-span-5">
          <h2 className="font-serif text-3xl font-light text-ivory md:text-4xl">
            {reel.title}
          </h2>
          {reel.role && (
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-tungsten">
              {reel.role}
            </p>
          )}
        </div>
        <div className="space-y-3 md:col-span-7">
          <p className="text-base font-light leading-relaxed text-ivory/80">
            {reel.directorNote}
          </p>
          <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted">
            {reel.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}
