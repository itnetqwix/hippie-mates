/* eslint-disable @next/next/no-img-element */
import React from "react";
import { HIPPIE_MATES_ASSETS } from "./assets";
import { CannabisLeafIcon } from "./HippieBrandSvgs";

export function CommunitySection() {
  return (
    <section
      id="community"
      aria-labelledby="join-community-heading"
      className="hm-dark-card rounded-[16px] p-3.5 flex flex-col justify-between text-center h-full"
    >
      <h2
        id="join-community-heading"
        className="flex items-center justify-center gap-1.5 hm-font-condensed text-[15.5px] sm:text-[17px] font-bold tracking-wide text-[#FFF4DA] uppercase"
      >
        <CannabisLeafIcon className="w-4 h-4 shrink-0" color="#70B94B" />
        <span>JOIN THE COMMUNITY</span>
        <CannabisLeafIcon className="w-4 h-4 shrink-0" color="#70B94B" />
      </h2>

      <div className="my-2.5 rounded-[10px] overflow-hidden border border-[#2d583a] shadow-md">
        <img
          src={HIPPIE_MATES_ASSETS.photography.communityGroup}
          alt="Group of smiling Hippie Mates friends sitting together"
          className="w-full h-[132px] object-cover object-center"
        />
      </div>

      <p className="text-[12.5px] sm:text-[13px] leading-[1.35] text-[#e7eadb] px-1">
        Make friends, share passions, ask questions, and be part of something
        real.
      </p>

      <div className="mt-3">
        <a
          href="#groups"
          className="hm-cta-pill-green inline-flex items-center justify-center px-5 py-1.5 rounded-full text-[#FFF4DA] text-[14px] font-bold tracking-wide uppercase hm-font-condensed hover:brightness-110 transition"
        >
          ENTER COMMUNITY
        </a>
      </div>
    </section>
  );
}
