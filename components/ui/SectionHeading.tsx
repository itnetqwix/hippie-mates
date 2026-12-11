import React from "react";
import {
  BotanicalLeafIcon,
  CuteSparkleStar,
} from "@/components/ui/RetroIllustrations";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  tone?: "dark" | "light";
  align?: "center" | "left";
}

export function SectionHeading({
  title,
  subtitle,
  tone = "dark",
  align = "center",
}: SectionHeadingProps) {
  const isLightText = tone === "light";

  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      <div
        className={`inline-flex items-center gap-2.5 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <CuteSparkleStar
          className="hidden h-4 w-4 shrink-0 sm:block"
          color={isLightText ? "#ffd95e" : "#ff3d8b"}
        />
        <BotanicalLeafIcon
          className="h-5 w-5 shrink-0 -rotate-12 sm:h-6 sm:w-6"
          color={isLightText ? "#8ce86d" : "#49b842"}
        />
        <h2
          className={`font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.65rem] ${
            isLightText ? "text-[#fffaf0]" : "text-[#162a1b]"
          }`}
        >
          {title}
        </h2>
        <BotanicalLeafIcon
          className="h-5 w-5 shrink-0 rotate-12 sm:h-6 sm:w-6"
          color={isLightText ? "#8ce86d" : "#49b842"}
        />
        <CuteSparkleStar
          className="hidden h-4 w-4 shrink-0 sm:block"
          color={isLightText ? "#ff77ae" : "#f6bd27"}
        />
      </div>
      {subtitle && (
        <p
          className={`mt-3 max-w-2xl text-sm font-medium leading-relaxed sm:text-base ${
            align === "center" ? "mx-auto" : ""
          } ${isLightText ? "text-[#dcead9]" : "text-[#4b6150]"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
