/* eslint-disable @next/next/no-img-element */
import React from "react";
import { MessageCircleMore } from "lucide-react";
import { HIPPIE_MATES_ASSETS } from "./assets";
import { CannabisLeafIcon, NeonHeart98 } from "./HippieBrandSvgs";

export function HighVibrationMatch() {
  return (
    <section
      id="matches"
      aria-labelledby="high-vibration-heading"
      className="hm-dark-card rounded-[18px] px-4 py-4 sm:px-5 sm:py-5 flex flex-col items-center text-center"
    >
      {/* Header */}
      <h2
        id="high-vibration-heading"
        className="flex items-center justify-center gap-2 hm-font-condensed text-[17px] sm:text-[20px] font-bold tracking-wider text-[#FFF4DA] uppercase"
      >
        <CannabisLeafIcon className="w-4 h-4 sm:w-5 sm:h-5" color="#70B94B" />
        <span>HIGH VIBRATION MATCH</span>
        <CannabisLeafIcon className="w-4 h-4 sm:w-5 sm:h-5" color="#70B94B" />
      </h2>

      {/* Two Circular Portraits + Glowing 98% Pink Heart */}
      <div className="mt-3.5 flex items-center justify-center gap-2.5 sm:gap-3.5 w-full">
        <div className="w-[88px] h-[88px] sm:w-[106px] sm:h-[106px] rounded-full overflow-hidden border-2 border-[#d4aa4f] shadow-[0_6px_16px_rgba(0,0,0,0.5)] shrink-0 bg-[#0d3320]">
          <img
            src={HIPPIE_MATES_ASSETS.photography.matchWoman}
            alt="Matched woman portrait"
            className="w-full h-full object-cover object-center"
          />
        </div>

        <NeonHeart98 />

        <div className="w-[88px] h-[88px] sm:w-[106px] sm:h-[106px] rounded-full overflow-hidden border-2 border-[#d4aa4f] shadow-[0_6px_16px_rgba(0,0,0,0.5)] shrink-0 bg-[#0d3320]">
          <img
            src={HIPPIE_MATES_ASSETS.photography.matchMan}
            alt="Matched man portrait"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>

      {/* Shared-interest description */}
      <p className="mt-3.5 text-[13px] sm:text-[14px] text-[#ebe9da] leading-[1.35] max-w-[330px]">
        You both love plants, live music, the outdoors and deep conversations.
      </p>

      {/* CHAT NOW Button */}
      <a
        href="#chat-preview"
        className="mt-3.5 hm-cta-pill-green px-7 py-2 rounded-full inline-flex items-center gap-2 text-[#FFF4DA] text-[15px] sm:text-[16px] font-bold tracking-wider uppercase hm-font-condensed hover:brightness-110 transition"
      >
        <span>CHAT NOW</span>
        <MessageCircleMore className="w-4 h-4 fill-[#FFF4DA] text-[#082A19]" />
      </a>
    </section>
  );
}
