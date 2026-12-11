"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Leaf, ShieldCheck, Sparkles, Sun } from "lucide-react";
import { TRUST_PILLARS } from "@/lib/landing-data";
import {
  CuteDoubleHeart,
  PeaceSymbolIcon,
  RetroFlowerAccent,
} from "@/components/ui/RetroIllustrations";

interface FinalCtaSectionProps {
  onOpenJoinModal: () => void;
}

export function FinalCtaSection({ onOpenJoinModal }: FinalCtaSectionProps) {
  return (
    <section className="relative py-8 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Vibrant Psychedelic Tie-Dye Final CTA Banner */}
        <div className="relative overflow-hidden rounded-[2.25rem] border-3 border-[#ffd95e]/75 shadow-[0_28px_65px_rgba(0,0,0,0.6)]">
          <Image
            src="/images/tie-dye-backdrop.jpg"
            alt="Colorful retro tie-dye swirl backdrop"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Centered radial vignette so colorful tie-dye edges glow vividly */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,26,14,0.88)_0%,rgba(8,26,14,0.65)_60%,rgba(8,26,14,0.45)_100%)]"
          />

          {/* Floating Sticker Accents */}
          <div
            aria-hidden="true"
            className="hm-animate-float absolute left-6 top-6 z-10 hidden sm:block"
          >
            <RetroFlowerAccent className="h-12 w-12" petalColor="#ff3d8b" centerColor="#ffd95e" />
          </div>
          <div
            aria-hidden="true"
            className="hm-animate-float-reverse absolute bottom-6 right-8 z-10 hidden sm:block"
          >
            <CuteDoubleHeart className="h-11 w-11" />
          </div>

          <div className="relative z-10 flex flex-col items-center px-6 py-14 text-center sm:px-12 sm:py-16 lg:py-20">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#ffd95e]/65 bg-[#081a0e]/85 px-5 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#ffd95e] backdrop-blur-sm">
              <PeaceSymbolIcon className="h-4 w-4" color="#ffd95e" strokeWidth={2.7} />
              <span>Peace • Love • Good Energy</span>
            </div>

            <h2 className="font-display mt-5 max-w-3xl text-3xl font-bold tracking-tight text-[#fffaf0] drop-shadow-md sm:text-5xl">
              Your Tribe Is Out There.
            </h2>

            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-[#f2f8f2] sm:text-xl">
              Find your people. Share your passions. Live freely.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenJoinModal}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-gradient-to-r from-[#49b842] to-[#17a585] px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-[0_14px_32px_rgba(73,184,66,0.5)] ring-2 ring-[#ffd95e]/85 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd95e] sm:px-10 sm:text-base"
              >
                <span>JOIN HIPPIE MATES</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Trust & Values Bar (Echoing Reference Bottom Green Strip) */}
        <div className="mt-8 grid gap-4 rounded-[1.75rem] border border-[#ffd95e]/30 bg-[#102d19] p-5 shadow-xl sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
          {TRUST_PILLARS.map((pillar, index) => (
            <div key={pillar.id} className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#fffaf0] shadow-sm">
                {index === 0 && <Sparkles className="h-5 w-5 text-[#ff3d8b]" />}
                {index === 1 && <Leaf className="h-5 w-5 text-[#49b842]" />}
                {index === 2 && <ShieldCheck className="h-5 w-5 text-[#ff7a29]" />}
                {index === 3 && <Sun className="h-5 w-5 text-[#e29f08]" />}
              </div>
              <div>
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-[#fffaf0]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[#d3e4d4]">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
