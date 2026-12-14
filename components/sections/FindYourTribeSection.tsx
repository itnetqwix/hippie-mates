import React from "react";
import Image from "next/image";
import { TRIBE_SHOWCASE } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CuteSparkleStar } from "@/components/ui/RetroIllustrations";

export function FindYourTribeSection() {
  return (
    <section id="discover" className="relative py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hm-parchment hm-cream-card-shadow rounded-[2.25rem] border-2 border-[#f3e4c3] px-5 py-10 text-[#162a1b] sm:px-8 sm:py-12 lg:px-10">
          <SectionHeading
            title="Find Your Tribe"
            subtitle="Every path brings its own rhythm. Meet the creative, earthy, and sunlit spirits who give our collective its color."
            tone="dark"
          />

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRIBE_SHOWCASE.map((item) => (
              <article
                key={item.id}
                className="group relative overflow-hidden rounded-[1.85rem] border-2 border-[#f4b926]/55 bg-[#0e2a17] text-[#fffaf0] shadow-[0_18px_38px_-14px_rgba(12,38,21,0.45)] transition duration-300 hover:-translate-y-1.5 hover:border-[#ffd95e] hover:shadow-2xl"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover object-top transition duration-500 group-hover:scale-106"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#07190d] via-[#07190d]/45 to-transparent"
                  />

                  <span
                    className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#162a1b] shadow-md"
                    style={{ backgroundColor: item.accentColor }}
                  >
                    <CuteSparkleStar className="h-3 w-3" color="#162a1b" />
                    {item.subtitle}
                  </span>

                  <div className="absolute bottom-3.5 left-3.5 right-3.5">
                    <h3 className="font-display text-xl font-bold leading-snug text-[#fffaf0] drop-shadow">
                      {item.archetype}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs font-medium leading-relaxed text-[#dcead9]">
                      {item.caption}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {item.interests.map((interest) => (
                        <span
                          key={interest}
                          className="rounded-full border border-[#ffd95e]/40 bg-[#07190d]/80 px-2.5 py-0.5 text-[10px] font-bold text-[#ffd95e] backdrop-blur-sm"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
