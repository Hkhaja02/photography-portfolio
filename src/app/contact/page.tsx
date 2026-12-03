import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a note to Hamza Khaja about photography, filmmaking, or creative collaborations.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-obsidian pb-28 pt-32 md:pt-40">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12">
          <div className="space-y-6 md:col-span-5">
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-tungsten">
              Correspondence
            </p>
            <h1 className="font-serif text-5xl font-light tracking-[0.02em] text-ivory">
              Leave a Note
            </h1>
            <p className="text-base font-light leading-relaxed text-ivory/75">
              This space is a personal archive of still frames and short films.
              If a story resonated with you, or you&rsquo;d like to connect over
              photography and filmmaking, feel free to write.
            </p>

            <div className="space-y-3 border-t border-hairline pt-6 font-mono text-[11px] tracking-[0.2em] uppercase text-muted">
              <p>Based in {siteConfig.location}</p>
              <p>
                <a
                  href={siteConfig.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/80 transition-colors hover:text-tungsten"
                >
                  YouTube · @hamstertypes
                </a>
              </p>
            </div>
          </div>

          <div className="md:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
