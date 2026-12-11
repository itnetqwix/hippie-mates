import React from "react";
import { Compass, HeartHandshake, Sparkles } from "lucide-react";
import { HOW_IT_WORKS_STEPS } from "@/lib/landing-data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RetroFlowerAccent } from "@/components/ui/RetroIllustrations";

const STEP_STYLES = {
  gold: {
    border: "border-[#ffd95e]/60",
    pill: "bg-[#ffd95e] text-[#162a1b]",
    iconBg: "bg-[#ffd95e]/20 text-[#ffd95e] ring-1 ring-[#ffd95e]/50",
    tagText: "text-[#ffd95e]",
    petal: "#ffd95e",
  },
  pink: {
    border: "border-[#ff77ae]/60",
    pill: "bg-[#ff3d8b] text-white",
    iconBg: "bg-[#ff3d8b]/20 text-[#ff77ae] ring-1 ring-[#ff77ae]/50",
    tagText: "text-[#ff77ae]",
    petal: "#ff3d8b",
  },
  green: {
    border: "border-[#7de068]/60",
    pill: "bg-[#49b842] text-white",
    iconBg: "bg-[#62c44d]/20 text-[#9cf27c] ring-1 ring-[#7de068]/50",
    tagText: "text-[#9cf27c]",
    petal: "#49b842",
  },
} as const;

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="hm-forest-texture relative py-8 sm:py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="How It Works"
          subtitle="Three cheerful, unhurried steps to step out of the noise and into a warm, grounded community."
          tone="light"
        />

        <div className="relative mt-9 grid gap-5 lg:grid-cols-3 lg:gap-6">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const style = STEP_STYLES[step.accent];
            return (
              <article
                key={step.stepNumber}
                className={`hm-retro-shadow group relative flex flex-col justify-between rounded-[2rem] border-2 bg-[#12371e]/95 p-6 text-[#fffaf0] transition duration-300 hover:-translate-y-1 sm:p-7 ${style.border}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest shadow-sm ${style.pill}`}
                    >
                      Step {step.stepNumber}
                    </span>

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6 ${style.iconBg}`}
                    >
                      {index === 0 && <Compass className="h-5 w-5" />}
                      {index === 1 && <Sparkles className="h-5 w-5" />}
                      {index === 2 && <HeartHandshake className="h-5 w-5" />}
                    </div>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold leading-snug text-[#fffaf0]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#d7e8d8]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-4">
                  <span className={`text-xs font-extrabold uppercase tracking-wider ${style.tagText}`}>
                    {step.tag}
                  </span>
                  <RetroFlowerAccent
                    className="h-7 w-7 transition-transform duration-500 group-hover:rotate-45"
                    petalColor={style.petal}
                    centerColor="#fffaf0"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
