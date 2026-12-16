/* eslint-disable @next/next/no-img-element */
import React from "react";
import { HIPPIE_MATES_ASSETS } from "./assets";
import { CannabisLeafIcon } from "./HippieBrandSvgs";

export function ConversationPreview() {
  return (
    <section
      id="chat-preview"
      aria-labelledby="conversations-heading"
      className="hm-cream-panel rounded-[18px] overflow-hidden flex flex-col"
    >
      {/* Top Header Strip */}
      <div className="bg-[#e8d2a4]/85 border-b border-[#cbb27d] px-3 py-2.5 flex items-center justify-center gap-1.5">
        <CannabisLeafIcon className="w-4 h-4 shrink-0" color="#559B34" />
        <h2
          id="conversations-heading"
          className="hm-font-condensed text-[14.5px] sm:text-[16.5px] font-bold tracking-wide text-[#132918] uppercase text-center"
        >
          GOOD CONVERSATIONS GROW CONNECTIONS
        </h2>
        <CannabisLeafIcon className="w-4 h-4 shrink-0" color="#559B34" />
      </div>

      {/* Chat Thread + Campfire Photo */}
      <div className="p-3.5 sm:p-4 grid grid-cols-1 sm:grid-cols-[1.28fr_0.92fr] gap-3 items-stretch flex-1">
        {/* Left: Static Chat Bubbles */}
        <div className="flex flex-col justify-between gap-2.5">
          {/* Incoming Message 1 */}
          <div className="flex items-start gap-2">
            <img
              src={HIPPIE_MATES_ASSETS.photography.chatAvatar}
              alt="Luna avatar"
              className="w-9 h-9 rounded-full border border-[#8f7744] object-cover shrink-0 mt-0.5 shadow-xs"
            />
            <div className="bg-[#fffaf0] border border-[#d7c294] rounded-2xl rounded-tl-sm px-3 py-2 text-[12.5px] leading-[1.3] text-[#18291a] shadow-xs">
              What&apos;s your favorite strain?{" "}
              <CannabisLeafIcon
                className="w-3.5 h-3.5 inline-block -mt-0.5"
                color="#559B34"
              />
            </div>
          </div>

          {/* Outgoing Reply */}
          <div className="self-end bg-gradient-to-r from-[#5a1f82] to-[#7b37a6] text-white rounded-2xl rounded-br-sm px-3.5 py-2 text-[12.5px] font-medium shadow-sm">
            Sour Diesel all day! 😄
          </div>

          {/* Incoming Message 2 */}
          <div className="flex items-start gap-2">
            <img
              src={HIPPIE_MATES_ASSETS.photography.chatAvatar}
              alt="Luna avatar"
              className="w-9 h-9 rounded-full border border-[#8f7744] object-cover shrink-0 mt-0.5 shadow-xs"
            />
            <div className="bg-[#fffaf0] border border-[#d7c294] rounded-2xl rounded-tl-sm px-3 py-2 text-[12.5px] leading-[1.3] text-[#18291a] shadow-xs">
              Nice! Let&apos;s swap stories &amp; smoke under the stars.
            </div>
          </div>
        </div>

        {/* Right: Campfire Under Stars Photograph */}
        <div className="rounded-[12px] overflow-hidden border border-[#2c4e32] shadow-md min-h-[160px] sm:min-h-full">
          <img
            src={HIPPIE_MATES_ASSETS.photography.campfireNight}
            alt="Friends gathered around a campfire under a starry night sky"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
