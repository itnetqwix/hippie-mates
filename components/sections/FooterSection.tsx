"use client";

import React from "react";
import Image from "next/image";
import { Globe, Instagram, Mail, Music2, Youtube } from "lucide-react";

interface FooterSectionProps {
  onOpenTopic: (topicKey: "about" | "contact" | "privacy" | "terms") => void;
}

export function FooterSection({ onOpenTopic }: FooterSectionProps) {
  return (
    <footer
      id="about"
      className="border-t border-[#ffd95e]/20 bg-[#081a0e] pb-10 pt-14 text-[#dcead9]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-16 w-16 shrink-0">
                <Image
                  src="/images/hippie-mates-logo.png"
                  alt="Hippie Mates Logo"
                  fill
                  className="object-contain"
                  sizes="64px"
                />
              </div>
              <div>
                <p className="font-groovy text-2xl text-[#ffd95e]">
                  Hippie <span className="text-[#ff77ae]">Mates</span>
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-[#9bc4a0]">
                  Find Your Groovy Partner
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-[#c4d8c6]">
              A sunlit retro-inspired community celebrating free-spirited
              people, nature lovers, music enthusiasts, and conscious,
              cannabis-friendly connections.
            </p>
          </div>

          {/* Navigation & Legal Links */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#ffd95e]">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTopic("about")}
                    className="cursor-pointer transition hover:text-[#ffd95e]"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTopic("contact")}
                    className="cursor-pointer transition hover:text-[#ffd95e]"
                  >
                    Contact
                  </button>
                </li>
                <li>
                  <a
                    href="#why-hippie-mates"
                    className="transition hover:text-[#ffd95e]"
                  >
                    Why Hippie Mates?
                  </a>
                </li>
                <li>
                  <a
                    href="#community"
                    className="transition hover:text-[#ffd95e]"
                  >
                    Community
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#ffd95e]">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-medium">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTopic("privacy")}
                    className="cursor-pointer transition hover:text-[#ffd95e]"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenTopic("terms")}
                    className="cursor-pointer transition hover:text-[#ffd95e]"
                  >
                    Terms of Service
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Social & Closing Motto */}
          <div className="flex flex-col justify-between md:col-span-3">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#ffd95e]">
                Follow Us
              </h3>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {[
                  { label: "Instagram", icon: Instagram },
                  { label: "Music Playlist", icon: Music2 },
                  { label: "YouTube", icon: Youtube },
                  { label: "Website", icon: Globe },
                  { label: "Email", icon: Mail },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => onOpenTopic("contact")}
                    aria-label={label}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#ffd95e]/30 bg-[#12331d] text-[#fffaf0] transition hover:-translate-y-0.5 hover:border-[#ff77ae] hover:bg-[#ff3d8b] hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 md:mt-8">
              <p className="text-base font-extrabold italic leading-snug text-[#ffd95e]">
                Good people. Good vibes.{" "}
                <span className="text-[#8ce86d]">Good roots.</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs font-medium text-[#8fb094] sm:flex-row">
          <p>© {new Date().getFullYear()} Hippie Mates. All rights reserved.</p>
          <p>Peace • Love • Cannabis • Connection</p>
        </div>
      </div>
    </footer>
  );
}
