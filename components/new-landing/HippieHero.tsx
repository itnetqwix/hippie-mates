/* eslint-disable @next/next/no-img-element */
import React from "react";
import { RIPSKIS_HIPPIEMATES_URL } from "@/lib/ripskis";
import { HIPPIE_MATES_ASSETS } from "./assets";
import { CannabisLeafIcon, RipskisHeroDualBadge } from "./HippieBrandSvgs";
import { MobileAppPreview } from "./MobileAppPreview";

export function HippieHero() {
  return (
    <section
      id="discover"
      className="relative w-full overflow-hidden bg-[#082A19]"
    >
      {/* Full-bleed Hero Scene Backdrop */}
      <div className="relative max-w-[1280px] mx-auto">
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          <img
            src={HIPPIE_MATES_ASSETS.photography.heroScene}
            alt="Smiling hippie couple in a wildflower meadow"
            className="w-full h-full object-cover object-[58%_12%]"
          />
          {/* Left soft readability gradient + bottom blend to forest green */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,42,25,0.48) 0%, rgba(8,42,25,0.22) 38%, rgba(8,42,25,0.02) 60%, rgba(8,42,25,0.28) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[115px]"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, rgba(8,42,25,0.82) 72%, #082A19 100%)",
            }}
          />
        </div>

        {/* Mobile/Tablet Hero Backdrop */}
        <div className="lg:hidden absolute inset-0 pointer-events-none">
          <img
            src={HIPPIE_MATES_ASSETS.photography.heroScene}
            alt=""
            className="w-full h-full object-cover object-center opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,42,25,0.65) 0%, rgba(8,42,25,0.45) 45%, #082A19 100%)",
            }}
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 pt-5 pb-6 lg:pt-6 lg:pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
            {/* Left Column: Floral Emblem + Headline + CTA */}
            <div className="lg:col-span-5 flex flex-col items-center text-center pt-2 sm:pt-3">
              <img
                src={HIPPIE_MATES_ASSETS.branding.heroFloralEmblem}
                alt="Hippie Mates — Find Your Groovy Partner"
                className="w-[290px] sm:w-[390px] lg:w-[445px] max-w-full h-auto drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
              />

              <h1 className="hm-font-serif font-bold text-white hm-hero-text-shadow text-[28px] sm:text-[34px] lg:text-[36px] leading-[1.16] mt-2 tracking-tight">
                Find your kindred spirit.
                <br />
                Share good vibes.
                <br />
                <span className="inline-flex items-center justify-center gap-1.5">
                  <span>Live on</span>
                  <span className="text-[#8CE052] font-extrabold tracking-wide">
                    RIPSKIS.
                  </span>
                  <CannabisLeafIcon
                    className="w-6 h-6 sm:w-7 sm:h-7 inline-block -mt-0.5"
                    color="#7CD14B"
                  />
                </span>
              </h1>

              <p className="mt-2.5 text-[15px] sm:text-[17px] text-[#FFF4DA] font-medium leading-[1.35] hm-hero-text-shadow max-w-[380px]">
                The online dating platform for
                <br />
                hippie hearts and cannabis souls.
              </p>

              <a
                id="join"
                href={RIPSKIS_HIPPIEMATES_URL}
                className="mt-4 hm-cta-pill-pink inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-white font-bold text-[15px] sm:text-[17px] tracking-wider uppercase hm-font-condensed hover:scale-[1.03] transition-transform"
              >
                <CannabisLeafIcon className="w-4 h-4 sm:w-5 sm:h-5" color="#A3F06C" />
                <span>JOIN THE COLLECTIVE</span>
                <CannabisLeafIcon className="w-4 h-4 sm:w-5 sm:h-5" color="#A3F06C" />
              </a>

              <p className="mt-2.5 text-[13px] sm:text-[14px] font-semibold text-[#FFD447] tracking-wide hm-hero-text-shadow">
                Peace &bull; Love &bull; Cannabis &bull; Connection
              </p>
            </div>

            {/* Center-Right Column: Desktop open couple showcase + RIPSKIS Dual Badge; Mobile dedicated couple card */}
            <div className="lg:col-span-4 flex flex-col items-center justify-end lg:min-h-[590px]">
              {/* Mobile/Tablet visible couple photography frame */}
              <div className="lg:hidden relative w-full max-w-[420px] rounded-2xl overflow-hidden border border-[#3e6b48] shadow-xl">
                <img
                  src={HIPPIE_MATES_ASSETS.photography.heroScene}
                  alt="Hippie Mates Couple"
                  className="w-full aspect-[4/3] object-cover object-[66%_25%]"
                />
                <div className="absolute bottom-3 right-3 scale-90 origin-bottom-right">
                  <RipskisHeroDualBadge />
                </div>
              </div>

              {/* Desktop positioned RIPSKIS dual badge overlapping lower torso of couple */}
              <div className="hidden lg:flex w-full justify-end pr-2 pb-16">
                <RipskisHeroDualBadge />
              </div>
            </div>

            {/* Right Column: Static Mobile Dating App Preview */}
            <div className="lg:col-span-3 flex justify-center lg:justify-end">
              <MobileAppPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
