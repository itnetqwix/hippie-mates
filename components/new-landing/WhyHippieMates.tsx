/* eslint-disable @next/next/no-img-element */
import React from "react";
import { HIPPIE_MATES_ASSETS, POWER_FEATURES } from "./assets";
import { PowerFeatureCard } from "./PowerFeatureCard";

export function WhyHippieMates() {
  return (
    <section
      aria-labelledby="why-hippie-mates-heading"
      className="hm-cream-panel rounded-[18px] px-4 py-5 sm:px-6 sm:py-6 flex flex-col justify-between h-full"
    >
      {/* Header Row with flanking flowers */}
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center justify-center gap-2 sm:gap-4 w-full">
          <img
            src={HIPPIE_MATES_ASSETS.decor.flowersLeft}
            alt=""
            aria-hidden="true"
            className="w-10 sm:w-14 h-auto object-contain shrink-0"
          />

          <h2
            id="why-hippie-mates-heading"
            className="hm-font-groovy text-[30px] sm:text-[42px] lg:text-[46px] leading-none tracking-tight flex flex-wrap items-center justify-center gap-x-2.5"
          >
            <span className="text-[#092414] hm-font-condensed font-extrabold tracking-normal">
              WHY
            </span>
            <span
              className="text-[#F8BE2C]"
              style={{
                textShadow:
                  "0 2px 0 rgba(9,36,20,0.22)",
              }}
            >
              HiPPiE
            </span>
            <span
              className="text-[#F01879]"
              style={{
                textShadow:
                  "0 2px 0 rgba(9,36,20,0.22)",
              }}
            >
              MATES
            </span>
          </h2>

          <img
            src={HIPPIE_MATES_ASSETS.decor.flowersRight}
            alt=""
            aria-hidden="true"
            className="w-10 sm:w-14 h-auto object-contain shrink-0"
          />
        </div>

        <p className="mt-1.5 flex items-center justify-center gap-2 text-[12.5px] sm:text-[14px] font-semibold text-[#1e3121]">
          <span className="text-[#F01879] text-[13px]" aria-hidden="true">
            ♥
          </span>
          <span>
            Old-school vibes. Real connections. A whole new kind of love.
          </span>
          <span className="text-[#F01879] text-[13px]" aria-hidden="true">
            ♥
          </span>
        </p>
      </div>

      {/* 6 Power Icons Grid (3 cols x 2 rows on tablet/desktop) */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-6">
        {POWER_FEATURES.map((feature) => (
          <PowerFeatureCard
            key={feature.id}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
}
