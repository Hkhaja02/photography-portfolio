"use client";

import { useEffect, useRef, useState } from "react";
import type { StoryFrame } from "@/types/media";

interface ResponsiveFrameProps {
  frame: StoryFrame;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

export function ResponsiveFrame({
  frame,
  alt,
  sizes = "(max-width: 768px) 100vw, 90vw",
  priority = false,
  className = "",
  imgClassName = "",
}: ResponsiveFrameProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [frame.fallbackSrc]);

  return (
    <div
      className={`relative overflow-hidden bg-surface ${className}`}
      style={{
        backgroundImage: `url(${frame.blurDataUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <picture>
        <source type="image/avif" srcSet={frame.avifSrcSet} sizes={sizes} />
        <source type="image/webp" srcSet={frame.webpSrcSet} sizes={sizes} />
        <img
          ref={imgRef}
          src={frame.fallbackSrc}
          alt={alt}
          width={frame.width}
          height={frame.height}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ease-out ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      </picture>
    </div>
  );
}
