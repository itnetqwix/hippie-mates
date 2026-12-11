import React from "react";
import { Heart, Mountain, Sparkles, Users } from "lucide-react";
import type { WhyFeatureItem } from "@/lib/landing-data";

export function BotanicalLeafIcon({
  className = "w-5 h-5",
  color = "#62c44d",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 3C14.7 8.4 14.3 12.2 15.2 16.4C12.2 12.6 8.8 10.6 4.8 9.8C7.1 13.7 10.2 16.2 13.9 17.8C10.1 17.6 6.7 18.8 4 21.4C8.2 21.9 11.7 21.3 14.8 19.6C14.1 21.8 12.8 23.7 10.8 25.1C13.3 25 14.9 24.1 15.7 22.8V28.5H16.6V22.8C17.4 24.1 19 25 21.5 25.1C19.5 23.7 18.2 21.8 17.5 19.6C20.6 21.3 24.1 21.9 28.3 21.4C25.6 18.8 22.2 17.6 18.4 17.8C22.1 16.2 25.2 13.7 27.5 9.8C23.5 10.6 20.1 12.6 17.1 16.4C18 12.2 17.3 8.4 16 3Z"
        fill={color}
      />
    </svg>
  );
}

export function PeaceSymbolIcon({
  className = "w-7 h-7",
  color = "#ffd95e",
  strokeWidth = 2.6,
}: {
  className?: string;
  color?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="16" cy="16" r="12" stroke={color} strokeWidth={strokeWidth} />
      <path
        d="M16 4V28M16 16L7.8 24.2M16 16L24.2 24.2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RetroFlowerAccent({
  className = "w-8 h-8",
  petalColor = "#ff3d8b",
  centerColor = "#ffd95e",
}: {
  className?: string;
  petalColor?: string;
  centerColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="22" cy="22" r="20" fill="#fffaf0" fillOpacity="0.95" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <ellipse
          key={angle}
          cx="22"
          cy="11"
          rx="4.4"
          ry="7.5"
          fill={petalColor}
          transform={`rotate(${angle} 22 22)`}
        />
      ))}
      <circle
        cx="22"
        cy="22"
        r="6.2"
        fill={centerColor}
        stroke="#162a1b"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function CuteDoubleHeart({
  className = "w-8 h-8",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20 35C20 35 6 26.2 6 15.6C6 10.6 9.8 7 14.4 7C17.1 7 19.3 8.4 20 10.4C20.7 8.4 22.9 7 25.6 7C30.2 7 34 10.6 34 15.6C34 26.2 20 35 20 35Z"
        fill="#ff3d8b"
        stroke="#fffaf0"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M20 28.5C20 28.5 12 23.2 12 16.8C12 14.1 14.1 12.2 16.5 12.2C18 12.2 19.3 13 20 14.3C20.7 13 22 12.2 23.5 12.2C25.9 12.2 28 14.1 28 16.8C28 23.2 20 28.5 20 28.5Z"
        fill="#ffd95e"
      />
    </svg>
  );
}

export function CuteSparkleStar({
  className = "w-5 h-5",
  color = "#ffd95e",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
        fill={color}
      />
    </svg>
  );
}

const BADGE_PALETTE: Record<
  WhyFeatureItem["badgeColor"],
  { outer: string; ring: string; inner: string }
> = {
  green: {
    outer: "#49b842",
    ring: "#a5f07d",
    inner: "#1b5e2b",
  },
  purple: {
    outer: "#8538f2",
    ring: "#cfb0ff",
    inner: "#5a1ab8",
  },
  orange: {
    outer: "#ff7a29",
    ring: "#ffc27a",
    inner: "#d45109",
  },
  pink: {
    outer: "#ff3d8b",
    ring: "#ffa3c9",
    inner: "#d61864",
  },
  teal: {
    outer: "#17a585",
    ring: "#7be8cf",
    inner: "#0e735c",
  },
  gold: {
    outer: "#f6bd27",
    ring: "#ffe88e",
    inner: "#cf8f08",
  },
};

export function RetroFeatureBadge({
  badgeColor,
  iconType,
}: {
  badgeColor: WhyFeatureItem["badgeColor"];
  iconType: WhyFeatureItem["iconType"];
}) {
  const palette = BADGE_PALETTE[badgeColor];

  return (
    <div className="relative mx-auto flex h-22 w-22 items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
      <svg
        viewBox="0 0 88 88"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full drop-shadow-[0_8px_16px_rgba(22,42,27,0.18)]"
      >
        <circle cx="44" cy="44" r="42" fill="#fffaf0" />
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg) => (
          <circle
            key={deg}
            cx="44"
            cy="15"
            r="12"
            fill={palette.outer}
            transform={`rotate(${deg} 44 44)`}
          />
        ))}
        <circle cx="44" cy="44" r="28" fill={palette.ring} />
        <circle cx="44" cy="44" r="23" fill={palette.inner} />
      </svg>

      <div className="relative z-10 flex items-center justify-center text-white">
        {iconType === "heart-leaf" && (
          <Heart className="h-7 w-7 fill-[#ffd95e] text-[#ffd95e]" strokeWidth={2.2} />
        )}
        {iconType === "peace" && (
          <PeaceSymbolIcon className="h-8 w-8" color="#ffffff" strokeWidth={2.7} />
        )}
        {iconType === "mountain" && (
          <Mountain className="h-7 w-7 text-[#fffaf0]" strokeWidth={2.3} />
        )}
        {iconType === "heart-sun" && (
          <Heart className="h-7 w-7 fill-[#ffe88e] text-[#ffe88e]" strokeWidth={2.2} />
        )}
        {iconType === "community" && (
          <Users className="h-7 w-7 text-[#ecfff9]" strokeWidth={2.2} />
        )}
        {iconType === "sparkles" && (
          <Sparkles className="h-7 w-7 text-[#fffaf0]" strokeWidth={2.2} />
        )}
      </div>
    </div>
  );
}

export function GlowingHeartOrb() {
  return (
    <div className="relative flex h-26 w-26 items-center justify-center">
      <div className="hm-animate-pulse-soft absolute inset-1 rounded-full bg-[#ff3d8b]/30 blur-lg" />
      <svg
        viewBox="0 0 104 104"
        fill="none"
        aria-hidden="true"
        className="relative h-26 w-26 drop-shadow-[0_0_18px_rgba(255,61,139,0.55)]"
      >
        <circle
          cx="52"
          cy="52"
          r="46"
          stroke="#ffd95e"
          strokeWidth="2"
          strokeDasharray="5 5"
          opacity="0.85"
        />
        <path
          d="M52 82C52 82 18 61.5 18 37.5C18 26.5 26.5 19 36.5 19C42.8 19 48.4 22.3 52 27.6C55.6 22.3 61.2 19 67.5 19C77.5 19 86 26.5 86 37.5C86 61.5 52 82 52 82Z"
          fill="#ff3d8b"
          fillOpacity="0.28"
          stroke="#ff77ae"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        <path
          d="M52 72C52 72 28 56.5 28 39.5C28 32.5 33.2 27.2 39.6 27.2C44.2 27.2 48.6 30 52 34.4C55.4 30 59.8 27.2 64.4 27.2C70.8 27.2 76 32.5 76 39.5C76 56.5 52 72 52 72Z"
          fill="#ff3d8b"
          fillOpacity="0.35"
          stroke="#ffd95e"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
