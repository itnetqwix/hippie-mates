"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { RIPSKIS_HIPPIEMATES_URL } from "@/lib/ripskis";
import { HIPPIE_MATES_ASSETS, NAV_ITEMS } from "./assets";

export function HippieHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      id="top"
      className="relative z-40 w-full bg-[#082A19] border-b border-[#1c4a30]/80 shadow-[0_4px_18px_rgba(0,0,0,0.45)]"
    >
      <div className="max-w-[1240px] mx-auto px-3 sm:px-5 h-[60px] sm:h-[68px] flex items-center justify-between gap-4">
        {/* Left: Circular floral logo badge overhanging into hero */}
        <div className="flex items-center gap-6 lg:gap-10">
          <a
            href="#top"
            className="relative z-50 shrink-0 block -mb-5 sm:-mb-7 mt-1 transition-transform hover:scale-105"
            aria-label="Hippie Mates Home"
          >
            <img
              src={HIPPIE_MATES_ASSETS.branding.headerBadge}
              alt="Hippie Mates Logo"
              className="w-[74px] h-[74px] sm:w-[92px] sm:h-[92px] object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
            />
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-[15px] lg:text-[16px] font-medium tracking-wide"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`hm-nav-link whitespace-nowrap ${
                  item.active ? "hm-nav-link-active font-semibold" : ""
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Join Now & Log In buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={RIPSKIS_HIPPIEMATES_URL}
            className="hm-cta-pill-pink px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-white text-[13px] sm:text-[15px] font-bold tracking-wide whitespace-nowrap transition-transform hover:scale-[1.03]"
          >
            Join Now
          </a>
          <a
            href="#login"
            className="px-4 sm:px-6 py-1.5 sm:py-2 rounded-full bg-[#0d3320] border border-[#a89242]/80 text-[#FFF4DA] text-[13px] sm:text-[15px] font-semibold tracking-wide whitespace-nowrap hover:bg-[#14472d] transition-colors"
          >
            Log In
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden ml-1 p-1.5 rounded-lg border border-[#2f6443] text-[#FFF4DA] hover:bg-[#10452D]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#072314] border-t border-[#1f4d32] px-5 py-4 space-y-2.5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block py-1.5 text-[15px] font-medium ${
                item.active ? "text-[#FFD447] font-semibold" : "text-[#FFF4DA]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
