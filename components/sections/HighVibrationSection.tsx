import React from "react";
import Image from "next/image";
import { Flame, Heart, Music, Sparkles } from "lucide-react";
import { HIGH_VIBRATION_INTERESTS } from "@/lib/landing-data";
import {
  BotanicalLeafIcon,
  CuteSparkleStar,
  GlowingHeartOrb,
  RetroFlowerAccent,
} from "@/components/ui/RetroIllustrations";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HighVibrationSection() {
  return (
    <section className="relative py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-6">
          {/* Left Panel: High Vibration Connection Emblem */}
          <div className="hm-retro-shadow relative flex flex-col justify-between overflow-hidden rounded-[2.25rem] border-2 border-[#ffd95e]/55 bg-[#102e1a] p-6 sm:p-8 lg:col-span-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-5 opacity-45"
            >
              <RetroFlowerAccent className="h-18 w-18" petalColor="#ff3d8b" centerColor="#ffd95e" />
            </div>

            <div>
              <div className="flex items-center justify-center gap-2 text-center">
                <BotanicalLeafIcon className="h-5 w-5 -rotate-12" color="#8ce86d" />
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ffd95e]">
                  High Vibration Connections
                </span>
                <BotanicalLeafIcon className="h-5 w-5 rotate-12" color="#8ce86d" />
              </div>

              <h2 className="font-display mt-3 text-center text-3xl font-bold leading-tight text-[#fffaf0] sm:text-[2.15rem]">
                Good Vibes Bring Good People Together.
              </h2>

              {/* Two happy people connected by glowing heart artwork */}
              <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-[#ffd95e] shadow-[0_0_28px_rgba(255,217,94,0.38)] sm:h-30 sm:w-30">
                  <Image
                    src="/images/tribe-2.jpg"
                    alt="Joyful woman smiling in warm wildflower light"
                    fill
                    className="object-cover object-top"
                    sizes="120px"
                  />
                </div>

                <GlowingHeartOrb />

                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-[#ff77ae] shadow-[0_0_28px_rgba(255,119,174,0.38)] sm:h-30 sm:w-30">
                  <Image
                    src="/images/tribe-1.jpg"
                    alt="Happy explorer smiling in sunlit forest pines"
                    fill
                    className="object-cover object-top"
                    sizes="120px"
                  />
                </div>
              </div>

              <p className="mx-auto mt-6 max-w-md text-center text-sm font-medium leading-relaxed text-[#dcead9] sm:text-base">
                When people gather around shared curiosity, live music, open
                skies, plant wisdom, and honest conversation, magic happens
                naturally.
              </p>
            </div>

            {/* Shared Interests Pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {HIGH_VIBRATION_INTERESTS.map((interest) => (
                <span
                  key={interest}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#ffd95e]/35 bg-[#091d10]/90 px-3 py-1.5 text-xs font-semibold text-[#fffaf0]"
                >
                  <Sparkles className="h-3 w-3 text-[#ffd95e]" />
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {/* Right Panel: Warm Cream Campfire Storytelling Card */}
          <div className="hm-parchment hm-cream-card-shadow flex flex-col justify-between rounded-[2.25rem] border-2 border-[#f3e4c3] p-6 text-[#162a1b] sm:p-8 lg:col-span-6">
            <div>
              <SectionHeading
                title="Shared Energy, Real Presence"
                subtitle="Less endless scrolling, more stargazing, acoustic harmonies, and kindred laughter."
                tone="dark"
                align="left"
              />

              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-3xl border-3 border-[#fffaf0] shadow-lg">
                <Image
                  src="/images/vibration-campfire.jpg"
                  alt="Two happy people talking beside a glowing campfire under a starry pine sky"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0b2414]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-bold text-[#fffaf0]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0b2414]/85 px-3.5 py-1.5">
                    <Flame className="h-3.5 w-3.5 text-[#ff7a29]" />
                    Stories Under the Stars
                  </span>
                  <CuteSparkleStar className="h-5 w-5" color="#ffd95e" />
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-[#ff3d8b]/20 bg-[#fffaf0] p-4 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#ffe8f2] text-[#ff3d8b]">
                  <Heart className="h-4 w-4 fill-[#ff3d8b]" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[#162a1b]">
                    Rooted in Kindness
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-[#4b6150]">
                    Warmth, respect, and open-hearted curiosity set the tone.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#49b842]/20 bg-[#fffaf0] p-4 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#e7fae3] text-[#288423]">
                  <Music className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-[#162a1b]">
                    Bonded by Rhythm
                  </h3>
                  <p className="mt-1 text-xs font-medium leading-relaxed text-[#4b6150]">
                    Festivals, vinyl nights, and trails shared with good company.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
