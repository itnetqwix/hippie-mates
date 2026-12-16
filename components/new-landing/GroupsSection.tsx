/* eslint-disable @next/next/no-img-element */
import React from "react";
import { GROUPS_DATA } from "./assets";

export function GroupsSection() {
  return (
    <section
      id="groups"
      aria-labelledby="groups-clubs-heading"
      className="hm-dark-card rounded-[16px] p-3.5 flex flex-col justify-between h-full"
    >
      <h2
        id="groups-clubs-heading"
        className="hm-font-condensed text-[15.5px] sm:text-[17px] font-bold tracking-wide text-[#FFF4DA] uppercase text-center"
      >
        GROUPS &amp; CLUBS
      </h2>

      <div className="my-2.5 flex flex-col gap-1.5">
        {GROUPS_DATA.map((group) => (
          <div
            key={group.id}
            className="bg-[#0e3420]/90 border border-[#2d593b] rounded-[9px] px-2.5 py-1.5 flex items-center gap-2.5"
          >
            <img
              src={group.icon}
              alt=""
              aria-hidden="true"
              className="w-7 h-7 rounded-full object-contain shrink-0"
            />
            <div className="min-w-0 text-left">
              <p className="text-[12.5px] font-bold text-white leading-tight truncate">
                {group.name}
              </p>
              <p className="text-[11px] text-[#bfd1c1] leading-tight">
                {group.members}
              </p>
            </div>
          </div>
        ))}
      </div>

      <a
        href="#community"
        className="hm-cta-pill-purple w-full py-1.5 rounded-full text-center text-white text-[13.5px] font-semibold tracking-wide hover:brightness-110 transition block"
      >
        View all groups
      </a>
    </section>
  );
}
