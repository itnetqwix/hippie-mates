import React from "react";

export function CannabisLeafIcon({
  className = "w-4 h-4",
  color = "#70B94B",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 6C30 16 28 24 30 34C23 23 16 17 10 15C14 23 20 30 28 37C18 33 10 34 4 38C12 41 20 42 28 42C22 46 17 50 14 54C21 52 27 49 31 45V58H33V45C37 49 43 52 50 54C47 50 42 46 36 42C44 42 52 41 60 38C54 34 46 33 36 37C44 30 50 23 54 15C48 17 41 23 34 34C36 24 34 16 32 6Z"
        fill={color}
        stroke="#082A19"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PeaceSymbolIcon({
  className = "w-6 h-6",
  strokeColor = "#FF8745",
  bgColor = "#082A19",
}: {
  className?: string;
  strokeColor?: string;
  bgColor?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="21"
        fill={bgColor}
        stroke={strokeColor}
        strokeWidth="4"
      />
      <line
        x1="24"
        y1="3"
        x2="24"
        y2="45"
        stroke={strokeColor}
        strokeWidth="3.8"
      />
      <line
        x1="24"
        y1="24"
        x2="9.5"
        y2="38.5"
        stroke={strokeColor}
        strokeWidth="3.8"
      />
      <line
        x1="24"
        y1="24"
        x2="38.5"
        y2="38.5"
        stroke={strokeColor}
        strokeWidth="3.8"
      />
    </svg>
  );
}

export function RipskisWhiteMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="#0D2716"
        stroke="#FFFFFF"
        strokeWidth="4.5"
      />
      {/* Stylized white leaf/map silhouette + angled white ribbon */}
      <path
        d="M22 60 C18 46, 26 30, 38 25 L41 36 L52 24 L54 38 L66 30 L58 55 L46 78 C34 78, 25 70, 22 60 Z"
        fill="#FFFFFF"
      />
      <g transform="rotate(-14 55 56)">
        <rect x="33" y="45" width="54" height="21" rx="3" fill="#FFFFFF" />
        <text
          x="60"
          y="60"
          textAnchor="middle"
          fill="#0D2716"
          fontSize="14.5"
          fontWeight="800"
          fontFamily="var(--font-hm-dm), Arial, sans-serif"
          letterSpacing="-0.4"
        >
          ripskis
        </text>
      </g>
    </svg>
  );
}

export function RipskisHeroDualBadge() {
  return (
    <div className="relative flex items-center select-none pointer-events-none">
      {/* Left Ripskis emblem circle */}
      <div className="relative z-10 w-[86px] h-[86px] sm:w-[98px] sm:h-[98px] rounded-full shadow-[0_6px_18px_rgba(0,0,0,0.55)]">
        <RipskisWhiteMark className="w-full h-full" />
      </div>
      {/* Right overlapping green circle: Live on RIPSKIS */}
      <div className="relative -ml-4 z-0 w-[96px] h-[96px] sm:w-[110px] sm:h-[110px] rounded-full bg-gradient-to-br from-[#276d2c] via-[#1b5420] to-[#0f3615] border-2 border-[#70B94B]/70 shadow-[0_8px_22px_rgba(0,0,0,0.55)] flex flex-col items-center justify-center text-center px-2">
        <CannabisLeafIcon
          className="w-4 h-4 mb-0.5 opacity-90"
          color="#9EE658"
        />
        <span className="text-[11px] sm:text-[13px] font-semibold text-white leading-none tracking-tight">
          Live on
        </span>
        <span className="text-[14px] sm:text-[16px] font-extrabold text-white tracking-wide leading-tight mt-0.5 hm-font-condensed">
          RIPSKIS
        </span>
        <div className="flex items-center gap-1 mt-0.5 opacity-90">
          <CannabisLeafIcon className="w-3 h-3" color="#9EE658" />
          <CannabisLeafIcon className="w-3.5 h-3.5" color="#70B94B" />
          <CannabisLeafIcon className="w-3 h-3" color="#9EE658" />
        </div>
      </div>
    </div>
  );
}

export function NeonHeart98() {
  return (
    <div className="relative flex flex-col items-center justify-center">
      <CannabisLeafIcon className="w-4 h-4 mb-0.5" color="#70B94B" />
      <div className="relative w-[78px] h-[68px] flex items-center justify-center hm-heart-glow">
        <svg viewBox="0 0 100 90" className="w-full h-full" aria-hidden="true">
          <path
            d="M50 84 C50 84 8 56 8 28 C8 13 20 4 33 4 C42 4 47 9 50 15 C53 9 58 4 67 4 C80 4 92 13 92 28 C92 56 50 84 50 84 Z"
            fill="rgba(240, 24, 121, 0.14)"
            stroke="#FF3B9A"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path
            d="M50 80 C50 80 12 54 12 28 C12 15 22 8 33 8 C41 8 46 13 50 18 C54 13 59 8 67 8 C78 8 88 15 88 28 C88 54 50 80 50 80 Z"
            fill="none"
            stroke="#FFD6EA"
            strokeWidth="1.2"
            opacity="0.7"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center pb-1.5 text-[20px] font-bold text-[#FFF4DA] tracking-tight hm-font-condensed">
          98%
        </span>
      </div>
    </div>
  );
}
