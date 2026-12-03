import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-hairline/80 bg-obsidian">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center md:px-10">
        <div className="space-y-1.5">
          <p className="font-serif text-lg tracking-[0.12em] uppercase text-ivory">
            {siteConfig.name}
          </p>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-muted">
            {siteConfig.subtitle} · {siteConfig.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[10px] tracking-[0.22em] uppercase text-muted">
          <Link href="/stories" className="transition-colors hover:text-ivory">
            Stories
          </Link>
          <Link href="/reels" className="transition-colors hover:text-ivory">
            Reels
          </Link>
          <a
            href={siteConfig.youtubeChannel}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-tungsten"
          >
            YouTube
          </a>
          <Link href="/contact" className="transition-colors hover:text-ivory">
            Contact
          </Link>
          <span className="text-muted/60">© {year}</span>
        </div>
      </div>
    </footer>
  );
}
