"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import type { StoryFrame } from "@/types/media";
import { siteConfig } from "@/config/site";
import { ResponsiveFrame } from "./ResponsiveFrame";

interface CinemaHeroProps {
  heroFrame: StoryFrame;
  heroStorySlug: string;
  heroStoryTitle: string;
}

export function CinemaHero({
  heroFrame,
  heroStorySlug,
  heroStoryTitle,
}: CinemaHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[96vh] w-full flex-col justify-between overflow-hidden bg-obsidian pt-20">
      {/* Background still with slow cinema drift */}
      <motion.div
        initial={prefersReduced ? false : { scale: 1.07, opacity: 0.35 }}
        animate={prefersReduced ? {} : { scale: 1.0, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <ResponsiveFrame
          frame={heroFrame}
          alt={heroFrame.caption || heroStoryTitle}
          sizes="100vw"
          priority
          className="h-full w-full"
          imgClassName="h-full w-full object-cover object-center"
        />
        {/* Atmospheric cinema vignettes & letterbox gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-obsidian/45" />
      </motion.div>

      {/* Top cinema framing metadata */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 pt-6 md:px-10">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="flex items-center gap-3 font-mono text-[10px] tracking-[0.26em] uppercase text-ivory/70"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-tungsten" />
          <span>Screening Room</span>
          <span className="hidden text-muted sm:inline">·</span>
          <span className="hidden text-muted sm:inline">2.39:1 / 35mm</span>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-mono text-[10px] tracking-[0.22em] uppercase text-ivory/60"
        >
          <Link
            href={`/stories/${heroStorySlug}`}
            className="transition-colors hover:text-tungsten"
          >
            Frame from &ldquo;{heroStoryTitle}&rdquo;
          </Link>
        </motion.div>
      </div>

      {/* Center / lower-third title card */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-28 md:px-10 md:pb-24">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl space-y-6"
        >
          <p className="font-mono text-[11px] tracking-[0.32em] uppercase text-tungsten">
            {siteConfig.subtitle}
          </p>

          <h1 className="font-serif text-5xl font-light leading-[1.04] tracking-[0.04em] text-ivory sm:text-7xl md:text-8xl">
            {siteConfig.name}
          </h1>

          <p className="max-w-xl text-base font-light leading-relaxed text-ivory/75 md:text-lg">
            {siteConfig.tagline} Landscapes, nature, architecture, and quiet
            human moments — sequenced like cinema.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-3">
            <Link
              href="/stories"
              className="group inline-flex items-center gap-3 border border-ivory/25 bg-obsidian/55 px-6 py-3 font-mono text-[11px] tracking-[0.24em] uppercase text-ivory backdrop-blur-sm transition-all duration-300 hover:border-tungsten hover:text-tungsten"
            >
              <span>Enter Stories</span>
            </Link>

            <Link
              href="/reels"
              className="group inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.24em] uppercase text-ivory/80 transition-colors hover:text-tungsten"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 transition-colors group-hover:border-tungsten">
                <Play className="h-3 w-3 translate-x-[1px] fill-current" />
              </span>
              <span>Watch Reels</span>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom scroll cue */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-ivory/10 px-6 py-4 md:px-10">
        <span className="font-mono text-[10px] tracking-[0.24em] uppercase text-muted">
          Landscape · Nature · Architecture · Portraits
        </span>
        <a
          href="#now-showing"
          className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-muted transition-colors hover:text-ivory"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
