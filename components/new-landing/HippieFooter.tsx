/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Heart, Instagram, Music2, Youtube } from "lucide-react";
import { HIPPIE_MATES_ASSETS } from "./assets";
import { PeaceSymbolIcon } from "./HippieBrandSvgs";

export function HippieFooter() {
  return (
    <footer className="w-full bg-[#051a0f] text-[#d6dfd0] py-5 px-4 sm:px-6 border-t border-[#163f27]">
      <div className="max-w-[1220px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Left: Small Floral Badge + Copyright */}
        <div className="flex items-center gap-3 shrink-0">
          <img
            src={HIPPIE_MATES_ASSETS.branding.footerBadge}
            alt="Hippie Mates"
            className="w-14 h-14 object-contain"
          />
          <div className="text-[11.5px] leading-snug text-[#c8d4c3]">
            <p>&copy; 2024 Hippie Mates.</p>
            <p>All rights reserved.</p>
          </div>
        </div>

        {/* Middle: Company / Support / Legal / Follow Us */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 text-[11.5px]">
          <div>
            <h3 className="hm-font-condensed text-[12px] font-bold tracking-wider text-[#FFF4DA] uppercase mb-1">
              COMPANY
            </h3>
            <ul className="space-y-0.5 text-[#c6d3c1]">
              <li>
                <a href="#top" className="hover:text-[#FFD447] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#top" className="hover:text-[#FFD447] transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#top" className="hover:text-[#FFD447] transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="hm-font-condensed text-[12px] font-bold tracking-wider text-[#FFF4DA] uppercase mb-1">
              SUPPORT
            </h3>
            <ul className="space-y-0.5 text-[#c6d3c1]">
              <li>
                <a href="#trust" className="hover:text-[#FFD447] transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#trust" className="hover:text-[#FFD447] transition-colors">
                  Safety Tips
                </a>
              </li>
              <li>
                <a href="#trust" className="hover:text-[#FFD447] transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="hm-font-condensed text-[12px] font-bold tracking-wider text-[#FFF4DA] uppercase mb-1">
              LEGAL
            </h3>
            <ul className="space-y-0.5 text-[#c6d3c1]">
              <li>
                <a href="#trust" className="hover:text-[#FFD447] transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#trust" className="hover:text-[#FFD447] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#trust" className="hover:text-[#FFD447] transition-colors">
                  Community Guidelines
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="hm-font-condensed text-[12px] font-bold tracking-wider text-[#FFF4DA] uppercase mb-1.5">
              FOLLOW US
            </h3>
            <div className="flex items-center gap-2.5">
              <a
                href="#top"
                aria-label="Instagram"
                className="w-7 h-7 rounded-md border border-[#8e4e69] text-[#ff709d] flex items-center justify-center hover:bg-[#193d28] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#top"
                aria-label="TikTok"
                className="w-7 h-7 rounded-md border border-[#723b66] text-[#f45f97] flex items-center justify-center hover:bg-[#193d28] transition-colors"
              >
                <Music2 className="w-4 h-4" />
              </a>
              <a
                href="#top"
                aria-label="YouTube"
                className="w-7 h-7 rounded-md bg-[#d8d4c8] text-[#051a0f] flex items-center justify-center hover:bg-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#community"
                aria-label="Community Love"
                className="w-7 h-7 rounded-lg bg-[#f01879] text-white flex items-center justify-center hover:brightness-110 transition"
              >
                <Heart className="w-4 h-4 fill-[#FFD447] text-[#FFD447]" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Brand Statement */}
        <div className="flex items-end gap-2.5 shrink-0 self-end lg:self-center">
          <div className="text-left leading-[1.15] font-bold text-[15px] sm:text-[16px]">
            <p className="text-[#FFD447]">Good people.</p>
            <p className="text-[#FFD447]">Good vibes.</p>
            <p className="text-[#70B94B]">Great roots.</p>
          </div>
          <PeaceSymbolIcon
            className="w-7 h-7 mb-0.5"
            strokeColor="#877844"
            bgColor="transparent"
          />
        </div>
      </div>
    </footer>
  );
}
