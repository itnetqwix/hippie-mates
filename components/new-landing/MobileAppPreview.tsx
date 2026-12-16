/* eslint-disable @next/next/no-img-element */
import React from "react";
import {
  Check,
  Flame,
  Heart,
  Mail,
  Menu,
  User,
  Users,
  Wifi,
  X,
} from "lucide-react";
import { HIPPIE_MATES_ASSETS } from "./assets";
import { CannabisLeafIcon } from "./HippieBrandSvgs";

export function MobileAppPreview() {
  return (
    <div className="relative mx-auto w-[285px] sm:w-[300px] lg:w-[308px] select-none">
      {/* iPhone Hardware Bezel */}
      <div className="hm-phone-shell rounded-[42px] p-[9px]">
        {/* Screen */}
        <div className="relative bg-[#07190e] rounded-[33px] overflow-hidden border border-[#1a3f28]">
          {/* Top Status Bar & Notch */}
          <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1 text-[10px] font-semibold text-white">
            <span>4:20</span>
            {/* Speaker Notch */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[108px] h-[20px] bg-[#0e1113] rounded-b-[14px] flex items-center justify-center gap-2">
              <span className="w-8 h-[3px] rounded-full bg-[#2a2f33]" />
              <span className="w-2 h-2 rounded-full bg-[#192836] border border-[#2f3b44]" />
            </div>
            <div className="flex items-center gap-1.5 text-white/90">
              <div className="flex items-end gap-[1.5px] h-2.5">
                <span className="w-[2px] h-1 bg-white rounded-xs" />
                <span className="w-[2px] h-1.5 bg-white rounded-xs" />
                <span className="w-[2px] h-2 bg-white rounded-xs" />
                <span className="w-[2px] h-2.5 bg-white rounded-xs" />
              </div>
              <Wifi className="w-3 h-3" />
              <div className="w-4 h-2.5 rounded-[2px] border border-white/80 p-[1px] flex items-center">
                <div className="w-full h-full bg-white rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* App Header Bar */}
          <div className="flex items-center justify-between px-4 py-2">
            <Menu className="w-4 h-4 text-[#b7ccb9]" />
            <div className="flex items-center gap-1 hm-font-groovy text-[19px] leading-none tracking-tight">
              <span className="text-[#FFD447]">Hippie</span>
              <span className="text-[#F01879]">Mates</span>
            </div>
            <CannabisLeafIcon className="w-4 h-4" color="#70B94B" />
          </div>

          {/* Filter Tabs */}
          <div className="px-3 pb-2.5 flex items-center justify-between gap-1.5 text-[11px] font-semibold">
            <span className="px-2.5 py-1 rounded-full bg-[#1b3c1c] border border-[#FFD447] text-[#FFD447]">
              Discover
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#0e2a18] border border-[#245234] text-[#dce8da]">
              Online Now
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#0e2a18] border border-[#245234] text-[#dce8da]">
              New Here
            </span>
          </div>

          {/* Profile Card */}
          <div className="mx-2.5 rounded-[16px] overflow-hidden border border-[#2c5d3c] relative aspect-[3/3.65] bg-[#0c2716]">
            <img
              src={HIPPIE_MATES_ASSETS.photography.phoneLunaPortrait}
              alt="Luna, 28 — Denver, CO"
              className="w-full h-full object-cover object-top"
            />
            {/* Bottom Gradient for text legibility */}
            <div
              className="absolute inset-x-0 bottom-0 h-[52%]"
              style={{
                background:
                  "linear-gradient(to top, rgba(6,22,12,0.97) 0%, rgba(6,22,12,0.82) 48%, transparent 100%)",
              }}
            />

            {/* Profile Info */}
            <div className="absolute inset-x-0 bottom-0 p-3 text-left text-white">
              <div className="flex items-center gap-1.5">
                <span className="text-[20px] font-bold leading-tight tracking-tight">
                  Luna, 28
                </span>
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#70B94B] text-[#082A19]">
                  <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                </span>
              </div>
              <p className="text-[11.5px] font-medium text-[#e9f2e4] leading-snug mt-0.5">
                Denver, CO
              </p>
              <p className="text-[11px] font-medium text-[#d2e4cf] leading-snug">
                Plant lover • Musician
              </p>
              <p className="text-[10.5px] text-[#bfd6bc] leading-snug mt-0.5">
                Seeks adventure &amp; deep connection
              </p>
            </div>
          </div>

          {/* Like / Pass / Connection Buttons */}
          <div className="py-3 px-6 flex items-center justify-center gap-5">
            <button
              type="button"
              aria-label="Pass"
              className="w-11 h-11 rounded-full bg-[#5a2689] border border-[#8e5bc2] flex items-center justify-center text-white shadow-[0_4px_10px_rgba(0,0,0,0.45)] hover:scale-105 transition-transform"
            >
              <X className="w-5 h-5 stroke-[3]" />
            </button>
            <button
              type="button"
              aria-label="Like"
              className="w-11 h-11 rounded-full bg-[#df5c2f] border border-[#ff9b6e] flex items-center justify-center text-white shadow-[0_4px_10px_rgba(0,0,0,0.45)] hover:scale-105 transition-transform"
            >
              <Heart className="w-5 h-5 fill-white" />
            </button>
            <button
              type="button"
              aria-label="Cannabis Connection"
              className="w-11 h-11 rounded-full bg-[#357322] border border-[#82d35e] flex items-center justify-center text-white shadow-[0_4px_10px_rgba(0,0,0,0.45)] hover:scale-105 transition-transform"
            >
              <CannabisLeafIcon className="w-6 h-6" color="#E4FFD1" />
            </button>
          </div>

          {/* Mobile Bottom Navigation */}
          <div className="border-t border-[#1e462d] bg-[#06140c] px-2 py-2 grid grid-cols-5 text-center">
            <div className="flex flex-col items-center gap-0.5 text-[#FFD447]">
              <Flame className="w-3.5 h-3.5" />
              <span className="text-[9px] font-semibold">Discover</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#9eb5a3]">
              <Heart className="w-3.5 h-3.5" />
              <span className="text-[9px]">Matches</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#9eb5a3]">
              <Mail className="w-3.5 h-3.5" />
              <span className="text-[9px]">Messages</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#9eb5a3]">
              <Users className="w-3.5 h-3.5" />
              <span className="text-[9px]">Community</span>
            </div>
            <div className="flex flex-col items-center gap-0.5 text-[#9eb5a3]">
              <User className="w-3.5 h-3.5" />
              <span className="text-[9px]">Profile</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
