import React from "react";
import Image from "next/image";
import { LIFESTYLE_PANELS, type LifestylePanelItem } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CuteSparkleStar } from "@/components/ui/RetroIllustrations";

const ACCENT_MAP: Record<
  LifestylePanelItem["accent"],
  { border: string; badge: string; tagline: string }
> = {
  pink: {
    border: "border-[#ff77ae]/60 hover:border-[#ff3d8b]",
    badge: "bg-[#ff3d8b] text-white",
    tagline: "text-[#ff8aba]",
  },
  green: {
    border: "border-[#7de068]/60 hover:border-[#62c44d]",
    badge: "bg-[#49b842] text-white",
    tagline: "text-[#9cf27c]",
  },
  orange: {
    border: "border-[#ff9d5c]/65 hover:border-[#ff7a29]",
    badge: "bg-[#ff7a29] text-white",
    tagline: "text-[#ffae75]",
  },
  gold: {
    border: "border-[#ffd95e]/70 hover:border-[#ffd95e]",
    badge: "bg-[#ffd95e] text-[#162a1b]",
    tagline: "text-[#ffd95e]",
  },
  purple: {
    border: "border-[#4fd8b6]/60 hover:border-[#17a585]",
    badge: "bg-[#17a585] text-white",
    tagline: "text-[#79f0d2]",
  },
  teal: {
    border: "border-[#ffd95e]/60 hover:border-[#f6bd27]",
    badge: "bg-[#ff3d8b] text-white",
    tagline: "text-[#ffd95e]",
  },
};

export function CommunityLifestyleSection() {
  return (
    <section id="community" className="hm-forest-texture relative py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Community & Lifestyle"
          subtitle="Six vibrant expressions of life inside the Hippie Mates world, celebrating freedom, curiosity, nature, and soulful company."
          tone="light"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LIFESTYLE_PANELS.map((panel) => {
            const style = ACCENT_MAP[panel.accent];
            return (
              <article
                key={panel.id}
                className={`hm-retro-shadow group flex flex-col overflow-hidden rounded-[1.85rem] border-2 bg-[#102d19] text-[#fffaf0] transition duration-300 hover:-translate-y-1.5 ${style.border}`}
              >
                <div className="relative m-2.5 aspect-[16/10] overflow-hidden rounded-[1.35rem]">
                  <Image
                    src={panel.image}
                    alt={panel.imageAlt}
                    fill
                    className="object-cover object-center transition duration-500 group-hover:scale-106"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0b2213]/85 via-transparent to-transparent"
                  />
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider shadow-md ${style.badge}`}
                  >
                    <CuteSparkleStar className="h-3 w-3" color="currentColor" />
                    {panel.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between px-5 pb-6 pt-2">
                  <div>
                    <p className={`text-xs font-extrabold uppercase tracking-wider ${style.tagline}`}>
                      {panel.tagline}
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-bold text-[#fffaf0]">
                      {panel.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#d3e4d4]">
                      {panel.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
