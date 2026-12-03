import Link from "next/link";
import { ArrowRight, ArrowUpRight, Film } from "lucide-react";
import { getFeaturedReel, getFeaturedStories, getStoryBySlug } from "@/lib/media";
import { CinemaHero } from "@/components/CinemaHero";
import { ResponsiveFrame } from "@/components/ResponsiveFrame";
import { ReelPlayer } from "@/components/ReelPlayer";

export default function HomePage() {
  const stories = getFeaturedStories();
  const featuredReel = getFeaturedReel();

  // Open the Screening Room with the Milky Way night-sky frame from "After Dusk"
  const heroStory = getStoryBySlug("after-dusk") || stories[0];
  const heroFrame = heroStory.coverFrame;

  return (
    <div className="bg-obsidian">
      <CinemaHero
        heroFrame={heroFrame}
        heroStorySlug={heroStory.slug}
        heroStoryTitle={heroStory.title}
      />

      {/* Now Showing — Featured Visual Stories */}
      <section
        id="now-showing"
        className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36"
      >
        <div className="mb-16 flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-tungsten">
              Now Showing · Visual Essays
            </p>
            <h2 className="font-serif text-4xl font-light tracking-[0.02em] text-ivory sm:text-5xl">
              Selected Stories
            </h2>
          </div>

          <Link
            href="/stories"
            className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-muted transition-colors hover:text-tungsten"
          >
            <span>Explore Full Archive</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="space-y-24 md:space-y-32">
          {stories.map((story, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <article
                key={story.slug}
                className="group grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                <Link
                  href={`/stories/${story.slug}`}
                  className={`relative block aspect-[16/10] overflow-hidden border border-hairline/80 bg-surface md:col-span-7 ${
                    isEven ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <ResponsiveFrame
                    frame={story.coverFrame}
                    alt={story.title}
                    sizes="(max-width: 768px) 100vw, 58vw"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover:opacity-20" />
                  <span className="absolute left-4 top-4 bg-obsidian/75 px-3 py-1 font-mono text-[10px] tracking-[0.22em] uppercase text-tungsten backdrop-blur-sm">
                    Scene {String(idx + 1).padStart(2, "0")}
                  </span>
                </Link>

                <div
                  className={`space-y-5 md:col-span-5 ${
                    isEven ? "md:order-1 md:pr-4" : "md:order-2 md:pl-4"
                  }`}
                >
                  <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.24em] uppercase text-muted">
                    <span className="text-tungsten">{story.category}</span>
                    <span>·</span>
                    <span>{story.location}</span>
                    <span>·</span>
                    <span>{story.year}</span>
                  </div>

                  <Link href={`/stories/${story.slug}`} className="block">
                    <h3 className="font-serif text-4xl font-light tracking-[0.02em] text-ivory transition-colors group-hover:text-tungsten md:text-5xl">
                      {story.title}
                    </h3>
                  </Link>

                  <p className="text-base font-light leading-relaxed text-ivory/75">
                    {story.directorNote || story.subtitle}
                  </p>

                  <div className="flex items-center justify-between border-t border-hairline/80 pt-5">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted">
                      {String(story.frameCount).padStart(2, "0")} Frames
                    </span>
                    <Link
                      href={`/stories/${story.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.22em] uppercase text-ivory transition-colors hover:text-tungsten"
                    >
                      <span>View Story</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Motion / Reels Screening Strip */}
      {featuredReel && (
        <section className="border-t border-hairline bg-surface/40">
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="space-y-3">
                <p className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] uppercase text-tungsten">
                  <Film className="h-3.5 w-3.5" />
                  <span>Motion Picture</span>
                </p>
                <h2 className="font-serif text-4xl font-light text-ivory sm:text-5xl">
                  Featured Reel
                </h2>
              </div>

              <Link
                href="/reels"
                className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase text-muted transition-colors hover:text-tungsten"
              >
                <span>All Reels</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <ReelPlayer reel={featuredReel} />
          </div>
        </section>
      )}

      {/* Quiet Closing Note */}
      <section className="border-t border-hairline bg-obsidian">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center md:px-10 md:py-28">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-muted">
            End of Reel
          </p>
          <h2 className="mt-4 font-serif text-3xl font-light text-ivory sm:text-4xl">
            Want to talk film, light, or a shared creative project?
          </h2>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 border border-ivory/25 px-7 py-3.5 font-mono text-[11px] tracking-[0.24em] uppercase text-ivory transition-all duration-300 hover:border-tungsten hover:text-tungsten"
          >
            <span>Leave a Note</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
