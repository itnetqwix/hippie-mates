import React from "react";
import { WHY_FEATURES, type WhyFeatureItem } from "@/lib/landing-data";
import {
  RetroFeatureBadge,
  RetroFlowerAccent,
} from "@/components/ui/RetroIllustrations";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CARD_ACCENT_STYLES: Record<WhyFeatureItem["badgeColor"], string> = {
  green: "hover:border-[#62c44d] hover:bg-[#f2fced]",
  purple: "hover:border-[#a26cf7] hover:bg-[#f6f0ff]",
  orange: "hover:border-[#ff8c42] hover:bg-[#fff4ec]",
  pink: "hover:border-[#ff5da0] hover:bg-[#fff0f6]",
  teal: "hover:border-[#32bfa0] hover:bg-[#eefcf8]",
  gold: "hover:border-[#f6bd27] hover:bg-[#fff9e6]",
};

export function WhyHippieMatesSection() {
  return (
    <section
      id="why-hippie-mates"
      className="relative py-8 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="hm-parchment hm-cream-card-shadow relative overflow-hidden rounded-[2.25rem] border-2 border-[#f3e4c3] px-5 py-10 text-[#162a1b] sm:px-8 sm:py-12 lg:px-10">
          {/* Corner Daisy Stickers */}
          <div aria-hidden="true" className="pointer-events-none absolute left-4 top-4 hidden opacity-90 md:block">
            <RetroFlowerAccent className="h-9 w-9" petalColor="#ffd95e" centerColor="#ff7a29" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute right-4 top-4 hidden opacity-90 md:block">
            <RetroFlowerAccent className="h-9 w-9" petalColor="#ff3d8b" centerColor="#ffd95e" />
          </div>

          <SectionHeading
            title="Why Hippie Mates?"
            subtitle="Rooted in 60s & 70s warmth, crafted for genuine people seeking joyful connection."
            tone="dark"
          />

          {/* 6-across horizontal editorial medallion strip on desktop (matches Reference) */}
          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {WHY_FEATURES.map((feature) => (
              <article
                key={feature.id}
                className={`group flex flex-col items-center rounded-3xl border border-[#162a1b]/10 bg-[#fffaf0]/88 px-3 py-5 text-center shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-lg ${CARD_ACCENT_STYLES[feature.badgeColor]}`}
              >
                <RetroFeatureBadge
                  badgeColor={feature.badgeColor}
                  iconType={feature.iconType}
                />
                <h3 className="font-display mt-4 text-base font-bold leading-snug tracking-tight text-[#162a1b]">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#4b6150]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
