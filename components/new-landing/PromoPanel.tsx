/* eslint-disable @next/next/no-img-element */
import React from "react";
import { ArrowRight } from "lucide-react";
import { HIPPIE_MATES_ASSETS } from "./assets";
import { RipskisWhiteMark } from "./HippieBrandSvgs";

export function PromoPanel() {
  return (
    <section
      id="promo"
      aria-labelledby="love-freely-heading"
      className="relative rounded-[16px] overflow-hidden border-[1.5px] border-[#6b864a] shadow-[0_10px_26px_rgba(4,16,9,0.5)] flex flex-col items-center justify-between p-4 text-center h-full min-h-[275px]"
    >
      {/* Tie-dye background */}
      <img
        src={HIPPIE_MATES_ASSETS.photography.promoTieDye}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Top & bottom readability vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,18,12,0.72) 0%, rgba(6,18,12,0.18) 45%, rgba(6,18,12,0.78) 100%)",
        }}
      />

      {/* Top Headline */}
      <div className="relative z-10 pt-0.5">
        <h2
          id="love-freely-heading"
          className="hm-font-condensed text-[23px] sm:text-[25px] font-bold leading-[1.04] tracking-wide uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
        >
          <span className="block text-[#FF9B3D]">LOVE FREELY.</span>
          <span className="block text-[#92E554]">LIVE GREEN.</span>
        </h2>
        <p className="mt-1 text-[13.5px] font-semibold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
          Live on{" "}
          <span className="text-[#92E554] font-extrabold tracking-wide">
            RIPSKIS.
          </span>
        </p>
      </div>

      {/* Center Circular RIPSKIS Logo */}
      <div className="relative z-10 my-2">
        <RipskisWhiteMark className="w-[98px] h-[98px] drop-shadow-[0_8px_18px_rgba(0,0,0,0.65)]" />
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10">
        <a
          href="#trust"
          className="hm-cta-pill-green inline-flex items-center gap-1.5 px-6 py-1.5 rounded-full text-[#FFF4DA] text-[14px] font-bold tracking-wider uppercase hm-font-condensed hover:brightness-110 transition"
        >
          <span>LEARN MORE</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
