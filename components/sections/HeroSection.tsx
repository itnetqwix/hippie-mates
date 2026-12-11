"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Heart, Music, Sparkles } from "lucide-react";
import {
  BotanicalLeafIcon,
  CuteDoubleHeart,
  CuteSparkleStar,
  PeaceSymbolIcon,
  RetroFlowerAccent,
} from "@/components/ui/RetroIllustrations";

interface HeroSectionProps {
  onOpenJoinModal: () => void;
}

export function HeroSection({ onOpenJoinModal }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0a2112] pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24 lg:pt-12"
    >
      {/* Full-bleed atmospheric sunlit forest & wildflower backdrop (inspired by Reference) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/lifestyle-nature.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071a0e]/95 via-[#0b2414]/82 to-[#0b2414]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#091d10] via-transparent to-[#071a0e]/70" />
      </div>

      {/* Warm golden sun glow behind couple & logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[12%] top-6 h-96 w-96 rounded-full bg-[#ffd95e]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-12 h-80 w-80 rounded-full bg-[#62c44d]/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Brand Emblem + Bold Serif Headline + Primary CTA */}
          <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
            <div className="relative mb-4 h-44 w-44 sm:h-52 sm:w-52 lg:h-56 lg:w-56">
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full bg-[#ffd95e]/28 blur-2xl"
              />
              <CuteSparkleStar
                className="hm-animate-float absolute -left-2 top-6 h-6 w-6"
                color="#ffd95e"
              />
              <CuteSparkleStar
                className="hm-animate-float-reverse absolute -right-1 bottom-8 h-5 w-5"
                color="#ff77ae"
              />
              <Image
                src="/images/hippie-mates-logo.png"
                alt="Hippie Mates — Find Your Groovy Partner emblem"
                fill
                priority
                className="relative object-contain drop-shadow-[0_16px_32px_rgba(0,0,0,0.6)]"
                sizes="(max-width: 640px) 176px, (max-width: 1024px) 208px, 224px"
              />
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-[-0.025em] text-[#fffaf0] drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-[3.5rem]">
              Find Your{" "}
              <span className="text-[#ffd95e]">Kindred Spirit.</span>
            </h1>

            <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-[#ecf5eb] sm:text-lg">
              Share good vibes. Meet like-minded souls. Celebrate freedom,
              connection and good energy.
            </p>

            {/* Primary & Secondary CTAs (Zero Purple) */}
            <div className="mt-7 flex flex-col items-center gap-3.5 sm:flex-row lg:items-start">
              <button
                type="button"
                onClick={onOpenJoinModal}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#ff3d8b] to-[#ff7a29] px-7 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-[0_14px_32px_rgba(255,61,139,0.45)] ring-2 ring-[#ffd95e]/80 transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffd95e] sm:text-base"
              >
                <BotanicalLeafIcon className="h-5 w-5" color="#b8ff94" />
                <span>JOIN THE COLLECTIVE</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <a
                href="#discover"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#ffd95e]/60 bg-[#0d2b17]/80 px-5 py-3.5 text-sm font-bold text-[#fffaf0] backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#ffd95e] hover:bg-[#174326]"
              >
                <span>Explore Tribe</span>
              </a>
            </div>

            {/* Golden Tagline Strip */}
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full border border-[#ffd95e]/40 bg-[#081d10]/85 px-5 py-2 text-xs font-bold tracking-wider text-[#ffd95e] shadow-lg backdrop-blur-sm sm:text-sm">
              <BotanicalLeafIcon className="h-4 w-4" color="#62c44d" />
              <span>Peace</span>
              <span className="text-[#ff77ae]" aria-hidden="true">•</span>
              <span>Love</span>
              <span className="text-[#ff77ae]" aria-hidden="true">•</span>
              <span>Cannabis</span>
              <span className="text-[#ff77ae]" aria-hidden="true">•</span>
              <span>Connection</span>
              <BotanicalLeafIcon className="h-4 w-4" color="#62c44d" />
            </div>
          </div>

          {/* Right Column: Lush Layered Botanical & Lifestyle Showcase (Echoing Reference Composition) */}
          <div className="relative lg:col-span-7">
            <div className="relative mx-auto flex max-w-2xl items-center justify-center lg:max-w-none">
              {/* Floating Colorful Retro Wildflowers & Hearts */}
              <div
                aria-hidden="true"
                className="hm-animate-float absolute -left-3 -top-4 z-30 hidden sm:block"
              >
                <RetroFlowerAccent
                  className="h-14 w-14 drop-shadow-xl"
                  petalColor="#ff3d8b"
                  centerColor="#ffd95e"
                />
              </div>
              <div
                aria-hidden="true"
                className="hm-animate-float-reverse absolute -top-5 right-14 z-30 hidden sm:block"
              >
                <RetroFlowerAccent
                  className="h-11 w-11 drop-shadow-xl"
                  petalColor="#ffd95e"
                  centerColor="#ff7a29"
                />
              </div>
              <div
                aria-hidden="true"
                className="hm-animate-float absolute -bottom-4 left-12 z-30 hidden sm:block"
                style={{ animationDelay: "1.2s" }}
              >
                <CuteDoubleHeart className="h-11 w-11 drop-shadow-xl" />
              </div>

              {/* Main Happy Couple Hero Frame */}
              <div className="relative w-full overflow-hidden rounded-[2.5rem] border-3 border-[#ffd95e]/75 bg-[#12371e] p-2 shadow-[0_32px_70px_rgba(0,0,0,0.65)] sm:w-[82%] sm:p-2.5 lg:mr-14">
                <div className="relative aspect-[16/12] w-full overflow-hidden rounded-[2rem]">
                  <Image
                    src="/images/hero-couple.jpg"
                    alt="Happy hippie couple embracing in a sunlit wildflower mountain meadow"
                    fill
                    priority
                    className="object-cover object-center transition-transform duration-700 hover:scale-103"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081c0f]/85 via-transparent to-[#081c0f]/15"
                  />

                  {/* Top-left Sticker Badge */}
                  <div className="hm-cute-sticker absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#fffaf0] px-3 py-1 text-[#162a1b]">
                    <PeaceSymbolIcon className="h-4 w-4" color="#49b842" strokeWidth={2.8} />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider">
                      Free Spirits
                    </span>
                  </div>

                  {/* Bottom Atmospheric Bar */}
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#ffd95e]/45 bg-[#081c0f]/88 px-4 py-3 backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff3d8b]/25 text-[#ff77ae] ring-1 ring-[#ff77ae]/50">
                        <Heart className="h-4 w-4 fill-[#ff3d8b]" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-bold text-[#fffaf0] sm:text-base">
                          Sunlit Roots & Kindred Souls
                        </p>
                        <p className="text-[11px] font-medium text-[#cbe0cc]">
                          Wildflower meadows, music & genuine energy
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#49b842]/28 px-3 py-1 text-[11px] font-bold text-[#b8ff94] ring-1 ring-[#62c44d]/50">
                      <Sparkles className="h-3 w-3" />
                      Plant-Positive
                    </span>
                  </div>
                </div>
              </div>

              {/* Overlapping Vertical Lifestyle Card on Far Right (Inspired by Reference's Right Anchor) */}
              <div className="relative -ml-16 hidden w-[36%] shrink-0 overflow-hidden rounded-[2rem] border-3 border-[#fffaf0]/90 bg-[#0d2b17] p-2 shadow-[0_24px_55px_rgba(0,0,0,0.75)] sm:block">
                <div className="relative aspect-[9/14] w-full overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="/images/tribe-4.jpg"
                    alt="Smiling free-spirited woman holding wildflowers in warm forest sunlight"
                    fill
                    className="object-cover object-top"
                    sizes="220px"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#081c0f] via-[#081c0f]/20 to-transparent"
                  />
                  <div className="absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between rounded-full bg-[#081c0f]/80 px-2.5 py-1 backdrop-blur-sm">
                    <span className="font-groovy text-xs text-[#ffd95e]">
                      Hippie <span className="text-[#ff77ae]">Mates</span>
                    </span>
                    <BotanicalLeafIcon className="h-3.5 w-3.5" color="#62c44d" />
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 rounded-xl border border-[#ffd95e]/35 bg-[#081c0f]/88 p-2.5 backdrop-blur-sm">
                    <p className="font-display text-sm font-bold leading-tight text-[#fffaf0]">
                      Nature & Music Lovers
                    </p>
                    <p className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-[#ffd95e]">
                      <Music className="h-3 w-3 text-[#ff77ae]" />
                      Good vibes every season
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Wildflower & Meadow Bottom Scallop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-end justify-between overflow-hidden px-4 opacity-85"
      >
        <div className="flex items-center gap-3">
          <RetroFlowerAccent className="h-7 w-7 translate-y-2" petalColor="#ff3d8b" centerColor="#ffd95e" />
          <BotanicalLeafIcon className="h-6 w-6 translate-y-1" color="#49b842" />
          <RetroFlowerAccent className="h-6 w-6 translate-y-2" petalColor="#ffd95e" centerColor="#ff7a29" />
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <RetroFlowerAccent className="h-6 w-6 translate-y-2" petalColor="#ff7a29" centerColor="#fffaf0" />
          <BotanicalLeafIcon className="h-6 w-6 translate-y-1" color="#62c44d" />
          <RetroFlowerAccent className="h-7 w-7 translate-y-2" petalColor="#ff3d8b" centerColor="#ffd95e" />
        </div>
      </div>
    </section>
  );
}
