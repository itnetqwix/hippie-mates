"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Menu, Sparkles, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/landing-data";

interface NavbarProps {
  onOpenJoinModal: () => void;
}

export function Navbar({ onOpenJoinModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#ffd95e]/20 bg-[#0b2414]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd95e]"
          aria-label="Hippie Mates Home"
        >
          <div className="relative h-12 w-12 shrink-0 transition-transform duration-300 group-hover:scale-108 group-hover:-rotate-3 sm:h-13 sm:w-13">
            <Image
              src="/images/hippie-mates-logo.png"
              alt="Hippie Mates Logo"
              fill
              priority
              className="object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
              sizes="52px"
            />
          </div>
          <div className="hidden sm:block">
            <span className="font-groovy block text-xl leading-none tracking-wide text-[#ffd95e]">
              Hippie <span className="text-[#ff77ae]">Mates</span>
            </span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#b9dec0]">
              Peace • Love • Vibes
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative rounded-full px-3 py-1.5 text-sm font-semibold text-[#fbf6eb] transition hover:bg-[#174326] hover:text-[#ffd95e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd95e]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenJoinModal}
            className="hidden cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#ff3d8b] to-[#ff7a29] px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_22px_rgba(255,61,139,0.38)] ring-2 ring-[#fffaf0]/40 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd95e] sm:inline-flex"
          >
            <Sparkles className="h-4 w-4 text-[#ffd95e]" />
            Join Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[#ffd95e]/35 bg-[#174326] text-[#fffaf0] transition hover:bg-[#215933] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#ffd95e]/15 bg-[#0e2d19] px-4 pb-6 pt-4 lg:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-2xl px-4 py-3 text-base font-semibold text-[#fbf6eb] transition hover:bg-[#174326] hover:text-[#ffd95e]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenJoinModal();
            }}
            className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff3d8b] to-[#ff7a29] px-6 py-3.5 text-base font-bold text-white shadow-lg transition hover:brightness-110"
          >
            <Sparkles className="h-4 w-4 text-[#ffd95e]" />
            Join Now
          </button>
        </nav>
      )}
    </header>
  );
}
