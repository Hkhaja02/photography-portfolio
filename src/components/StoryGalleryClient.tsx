"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Story } from "@/types/media";
import { siteConfig } from "@/config/site";
import { ResponsiveFrame } from "./ResponsiveFrame";

interface StoryGalleryClientProps {
  stories: Story[];
}

export function StoryGalleryClient({ stories }: StoryGalleryClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filtered =
    activeCategory === "All"
      ? stories
      : stories.filter((s) => s.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Category filter bar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-hairline pb-6">
        {siteConfig.categories.map((cat) => {
          const active = activeCategory === cat;
          const count =
            cat === "All"
              ? stories.length
              : stories.filter((s) => s.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`relative px-4 py-2 font-mono text-[11px] tracking-[0.22em] uppercase transition-colors ${
                active
                  ? "text-obsidian"
                  : "border border-hairline text-muted hover:border-ivory/30 hover:text-ivory"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="story-filter-pill"
                  className="absolute inset-0 bg-ivory"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span>{cat}</span>
                <span className={`text-[9px] ${active ? "text-obsidian/65" : "text-muted/60"}`}>
                  {String(count).padStart(2, "0")}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Stories grid */}
      <motion.div layout className="grid grid-cols-1 gap-12 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((story, idx) => (
            <motion.article
              layout
              key={story.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group"
            >
              <Link href={`/stories/${story.slug}`} className="block space-y-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-hairline/80 bg-surface">
                  <ResponsiveFrame
                    frame={story.coverFrame}
                    alt={story.title}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-35" />

                  {/* Top-left cinema tag */}
                  <div className="absolute left-4 top-4 flex items-center gap-2 bg-obsidian/75 px-3 py-1 font-mono text-[10px] tracking-[0.22em] uppercase text-tungsten backdrop-blur-sm">
                    <span>{story.category}</span>
                  </div>

                  {/* Bottom-right frame count */}
                  <div className="absolute bottom-4 right-4 bg-obsidian/75 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] uppercase text-ivory/80 backdrop-blur-sm">
                    {String(story.frameCount).padStart(2, "0")} Frames
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-3xl font-light tracking-[0.02em] text-ivory transition-colors group-hover:text-tungsten">
                      {story.title}
                    </h2>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-tungsten" />
                  </div>
                  <p className="text-sm font-light leading-relaxed text-muted">
                    {story.subtitle}
                  </p>
                  <p className="pt-1 font-mono text-[10px] tracking-[0.2em] uppercase text-muted/75">
                    {story.location} · {story.year}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
