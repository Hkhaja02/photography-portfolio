"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Info, X } from "lucide-react";
import type { StoryFrame } from "@/types/media";
import { formatExifLine } from "@/lib/media";

interface ScreeningLightboxProps {
  frames: StoryFrame[];
  storyTitle: string;
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function ScreeningLightbox({
  frames,
  storyTitle,
  activeIndex,
  onClose,
  onNavigate,
}: ScreeningLightboxProps) {
  const [showInfo, setShowInfo] = useState(true);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < frames.length;
  const currentFrame = isOpen ? frames[activeIndex] : null;

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex - 1 + frames.length) % frames.length);
  }, [activeIndex, frames.length, onNavigate]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate((activeIndex + 1) % frames.length);
  }, [activeIndex, frames.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      if (e.key.toLowerCase() === "i") setShowInfo((v) => !v);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext]);

  const exifLine = currentFrame ? formatExifLine(currentFrame) : null;

  return (
    <AnimatePresence>
      {isOpen && currentFrame && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[100] flex flex-col bg-[#050507]/98 backdrop-blur-lg"
          role="dialog"
          aria-modal="true"
          aria-label={`Screening Mode — ${storyTitle}`}
        >
          {/* Top screening bar */}
          <div className="flex items-center justify-between px-5 py-4 md:px-8">
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] uppercase text-muted">
              <span className="text-tungsten">
                Frame {String(currentFrame.index).padStart(2, "0")} /{" "}
                {String(frames.length).padStart(2, "0")}
              </span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden text-ivory/70 sm:inline">{storyTitle}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowInfo((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors ${
                  showInfo
                    ? "border-tungsten/50 text-tungsten"
                    : "border-hairline text-muted hover:text-ivory"
                }`}
                title="Toggle technical info (I)"
              >
                <Info className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Info</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded border border-hairline text-ivory/80 transition-colors hover:border-ivory/40 hover:text-ivory"
                aria-label="Exit screening mode"
                title="Close (Esc)"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Main stage */}
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-2 md:px-16"
            onClick={onClose}
          >
            {frames.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 bg-obsidian/70 text-ivory/80 backdrop-blur-sm transition-all hover:border-tungsten hover:text-tungsten md:left-6"
                aria-label="Previous frame"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={currentFrame.id}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                onClick={(e) => e.stopPropagation()}
                className="relative flex max-h-[78vh] max-w-[92vw] items-center justify-center"
              >
                <picture>
                  <source
                    type="image/avif"
                    srcSet={currentFrame.avifSrcSet}
                    sizes="95vw"
                  />
                  <source
                    type="image/webp"
                    srcSet={currentFrame.webpSrcSet}
                    sizes="95vw"
                  />
                  <img
                    src={currentFrame.fallbackSrc}
                    alt={currentFrame.caption || `${storyTitle} — Frame ${currentFrame.index}`}
                    className="max-h-[78vh] max-w-[90vw] object-contain shadow-2xl"
                  />
                </picture>
              </motion.div>
            </AnimatePresence>

            {frames.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 bg-obsidian/70 text-ivory/80 backdrop-blur-sm transition-all hover:border-tungsten hover:text-tungsten md:right-6"
                aria-label="Next frame"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom cinema metadata bar */}
          <div className="min-h-[68px] border-t border-hairline/70 px-5 py-4 md:px-8">
            <AnimatePresence mode="wait">
              {showInfo && (
                <motion.div
                  key={currentFrame.id + "-info"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2 }}
                  className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 md:flex-row md:items-center"
                >
                  <p className="text-sm font-light text-ivory/90">
                    {currentFrame.caption || storyTitle}
                  </p>
                  {exifLine && (
                    <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-tungsten/90">
                      {exifLine}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
