# Hamza Khaja — Stills & Motion

A cinema-inspired photography and filmmaking portfolio built with **Next.js (App Router)**, **Tailwind CSS**, and **Framer Motion**, statically exported for **Netlify**.

## Overview

Designed around a darkroom screening-room aesthetic (`#09090B`), this site sequences still photography into curated **Visual Stories** alongside a dedicated **Motion & Reels** theater. Rather than relying on a runtime CMS or external image CDN, all photography is managed directly in Git and processed at build time into responsive AVIF/WebP sets with blur-up placeholders and extracted exposure metadata.

### Key Features

- **Cinema Screening Room UI**: Obsidian darkroom palette, subtle analog film-grain overlay, editorial serif typography (`Cormorant Garamond`), and technical monospace metadata (`JetBrains Mono`).
- **Curated Visual Stories**: Sequenced photo essays across Landscape, Nature, Architecture, and Portraits with category filtering and Framer Motion layout transitions.
- **Screening Mode Lightbox**: Full-screen distraction-free viewer supporting keyboard navigation (`←`, `→`, `Esc`, and `I` to toggle camera exposure metadata).
- **Motion & Reels Theater**: Minimal-chrome video showcase supporting YouTube, Vimeo, and local video sources with lazy poster loading.
- **Build-Time Media & EXIF Pipeline**: [`scripts/process-media.mjs`](scripts/process-media.mjs) uses `sharp` and `exifr` to generate responsive `.avif` and `.webp` variants (`800w`, `1600w`, `2400w`), base64 blur-up placeholders, and a typed JSON manifest with incremental local caching.
- **Static Export & Netlify Forms**: Pre-rendered static bundle (`output: "export"`) with a zero-backend contact form wired through [`public/__forms.html`](public/__forms.html).

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion
- **Media Pipeline**: Sharp (AVIF/WebP encoding & blur placeholders), exifr (EXIF parsing)
- **Hosting & Forms**: Netlify (`netlify.toml` + Netlify Forms)

---

## Project Structure

```text
├── content/
│   ├── stories/           # Numbered Visual Story directories (story.json + stills)
│   └── reels/             # Motion reels manifest (reels.json)
├── public/
│   └── __forms.html       # Static Netlify Forms definition
├── scripts/
│   └── process-media.mjs  # Build-time AVIF/WebP optimizer & EXIF extractor
├── src/
│   ├── app/               # App Router pages (/, /stories, /stories/[slug], /reels, /contact)
│   ├── components/        # CinemaHero, ResponsiveFrame, ScreeningLightbox, ReelPlayer, ContactForm
│   ├── config/            # Site metadata and navigation config
│   ├── lib/               # Media manifest helpers and EXIF formatting
│   └── types/             # TypeScript definitions
├── netlify.toml           # Netlify build & publish configuration
└── next.config.ts         # Static export configuration
```

---

## Content Architecture

### Visual Stories

Each directory under `content/stories/` contains numbered image files and a `story.json` metadata descriptor:

```json
{
  "slug": "example-story",
  "order": 1,
  "title": "Story Title",
  "subtitle": "One-line summary of the sequence.",
  "category": "Landscape",
  "location": "Location",
  "year": "2026",
  "featured": true,
  "filmStockOrCamera": "Canon EOS R",
  "coverImage": "01-opening-frame.jpg",
  "directorNote": "Brief note introducing the sequence.",
  "frames": [
    {
      "file": "01-opening-frame.jpg",
      "caption": "Optional frame caption."
    }
  ]
}
```

### Motion Reels

Reels are defined in `content/reels/reels.json` with support for `youtube`, `vimeo`, and `local` providers.

---

## Local Development

```bash
npm install
npm run dev
```

To run the media pipeline and static production build:

```bash
npm run build
```

The static bundle is generated in `out/` and deployed via `netlify.toml` (Node 22, build command `npm run build`, publish directory `out`).
