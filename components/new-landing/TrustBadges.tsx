/* eslint-disable @next/next/no-img-element */
import React from "react";
import { TRUST_ITEMS } from "./assets";

export function TrustBadges() {
  return (
    <section
      id="trust"
      aria-label="Community Trust Guarantees"
      className="w-full bg-[#072315] border-t border-b border-[#5b713d]/70"
    >
      <div className="max-w-[1220px] mx-auto px-3 sm:px-5 py-3.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-[#2d5438]">
          {TRUST_ITEMS.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-3 px-3 py-2.5 lg:py-1"
            >
              <img
                src={item.icon}
                alt={item.title}
                className="w-9 h-9 object-contain shrink-0"
              />
              <div className="min-w-0">
                <h3 className="hm-font-condensed text-[12.5px] font-bold tracking-wide text-[#FFD447] uppercase leading-tight">
                  {item.title}
                </h3>
                <p className="text-[11px] text-[#dce5d5] leading-[1.28] mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
