/* eslint-disable @next/next/no-img-element */
import React from "react";
import { EVENTS_DATA } from "./assets";
import { CannabisLeafIcon } from "./HippieBrandSvgs";

export function EventsSection() {
  return (
    <section
      id="events"
      aria-labelledby="upcoming-events-heading"
      className="hm-dark-card rounded-[16px] p-3.5 flex flex-col justify-between h-full"
    >
      <h2
        id="upcoming-events-heading"
        className="flex items-center justify-center gap-1.5 hm-font-condensed text-[15.5px] sm:text-[17px] font-bold tracking-wide text-[#FFF4DA] uppercase"
      >
        <CannabisLeafIcon className="w-4 h-4 shrink-0" color="#70B94B" />
        <span>UPCOMING EVENTS</span>
        <CannabisLeafIcon className="w-4 h-4 shrink-0" color="#70B94B" />
      </h2>

      <div className="my-2.5 flex flex-col gap-2">
        {EVENTS_DATA.map((ev) => (
          <div
            key={ev.id}
            className="bg-[#0a2919]/95 border border-[#315d3e] rounded-[11px] p-2 flex items-center justify-between gap-2"
          >
            {/* Left Calendar Badge + Details */}
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-[38px] shrink-0 rounded-[7px] overflow-hidden border border-[#d68c34] text-center shadow-xs">
                <div className="bg-[#d65b28] text-white text-[9px] font-bold uppercase tracking-wider py-[1.5px] leading-none">
                  {ev.month}
                </div>
                <div className="bg-[#FFF4DA] text-[#112416] text-[15px] font-extrabold leading-[1.2] py-0.5">
                  {ev.day}
                </div>
              </div>

              <div className="min-w-0 text-left">
                <p className="text-[13px] font-bold text-white leading-tight truncate">
                  {ev.title}
                </p>
                <p className="text-[11px] text-[#e1e9d8] leading-tight truncate">
                  {ev.location}
                </p>
                <p className="text-[9.5px] text-[#b8ccb9] leading-tight mt-0.5 truncate">
                  {ev.tags}
                </p>
              </div>
            </div>

            {/* Right Event Thumbnail */}
            <img
              src={ev.image}
              alt={ev.title}
              className="w-[66px] h-[46px] rounded-[7px] object-cover border border-[#72673d] shrink-0"
            />
          </div>
        ))}
      </div>

      <a
        href="#promo"
        className="hm-cta-pill-purple w-full py-1.5 rounded-full text-center text-white text-[13.5px] font-semibold tracking-wide hover:brightness-110 transition block"
      >
        View all events
      </a>
    </section>
  );
}
