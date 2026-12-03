"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { Story } from "@/types/media";
import { formatExifLine } from "@/lib/media";
import { ResponsiveFrame } from "./ResponsiveFrame";
import { ScreeningLightbox } from "./ScreeningLightbox";

interface StoryScreeningClientProps {
  story: Story;
  nextStory: Story | null;
}

export function StoryScreeningClient({
  story,
  nextStory,
}: StoryScreeningClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <article className="bg-obsidian pb-24 pt-28 md:pt-36">
      {/* Header / Title Card */}
      <header className="mx-auto max-w-5xl px-6 pb-16 md:px-10 md:pb-24">
        <Link
          href="/stories"
          className="mb-10 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-muted transition-colors hover:text-tungsten"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Visual Stories</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.24em] uppercase text-tungsten">
            <span>{story.category}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{story.location}</span>
            <span className="text-muted">·</span>
            <span className="text-muted">{story.year}</span>
          </div>

          <h1 className="font-serif text-5xl font-light tracking-[0.03em] text-ivory sm:text-6xl md:text-7xl">
            {story.title}
          </h1>

          <p className="max-w-2xl text-lg font-light leading-relaxed text-ivory/80">
            {story.directorNote || story.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-hairline pt-6 font-mono text-[10px] tracking-[0.22em] uppercase text-muted">
            <span>{String(story.frameCount).padStart(2, "0")} Frames</span>
            {story.filmStockOrCamera && <span>{story.filmStockOrCamera}</span>}
            <span className="text-ivory/50">Click any frame for Screening Mode</span>
          </div>
        </motion.div>
      </header>

      {/* Sequenced Cinema Frames */}
      <section className="mx-auto max-w-6xl space-y-20 px-6 md:space-y-28 md:px-10">
        {story.frames.map((frame, idx) => {
          const exifLine = formatExifLine(frame);
          const isPortrait = frame.orientation === "portrait";

          return (
            <motion.figure
              key={frame.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`mx-auto ${isPortrait ? "max-w-2xl" : "max-w-5xl"}`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full cursor-zoom-in overflow-hidden border border-hairline/70 bg-surface text-left focus:outline-none focus:ring-1 focus:ring-tungsten"
                aria-label={`Open frame ${frame.index} in Screening Mode`}
              >
                <div
                  style={{ aspectRatio: `${frame.width} / ${frame.height}` }}
                  className="w-full"
                >
                  <ResponsiveFrame
                    frame={frame}
                    alt={frame.caption || `${story.title} — Frame ${frame.index}`}
                    sizes={isPortrait ? "(max-width: 768px) 100vw, 672px" : "(max-width: 1024px) 100vw, 1024px"}
                    priority={idx === 0}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  />
                </div>

                <div className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 bg-obsidian/70 text-ivory/80 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" />
                </div>
              </button>

              <figcaption className="mt-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-baseline">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-tungsten">
                    {String(frame.index).padStart(2, "0")}
                  </span>
                  {frame.caption && (
                    <span className="text-sm font-light text-ivory/80">
                      {frame.caption}
                    </span>
                  )}
                </div>

                {exifLine && (
                  <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-muted">
                    {exifLine}
                  </span>
                )}
              </figcaption>
            </motion.figure>
          );
        })}
      </section>

      {/* Next Story Footer Card */}
      {nextStory && nextStory.slug !== story.slug && (
        <section className="mx-auto mt-28 max-w-5xl border-t border-hairline px-6 pt-16 md:px-10">
          <p className="mb-4 font-mono text-[10px] tracking-[0.26em] uppercase text-muted">
            Next Screening
          </p>
          <Link
            href={`/stories/${nextStory.slug}`}
            className="group flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <h2 className="font-serif text-4xl font-light text-ivory transition-colors group-hover:text-tungsten md:text-5xl">
                {nextStory.title}
              </h2>
              <p className="mt-2 font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
                {nextStory.category} · {nextStory.location} ·{" "}
                {String(nextStory.frameCount).padStart(2, "0")} Frames
              </p>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-ivory/80 transition-colors group-hover:text-tungsten">
              <span>Continue</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </section>
      )}

      <ScreeningLightbox
        frames={story.frames}
        storyTitle={story.title}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </article>
  );
}
