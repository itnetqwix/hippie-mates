/* eslint-disable @next/next/no-img-element */
import React from "react";

interface PowerFeatureCardProps {
  icon: string;
  title: string;
  description: string;
}

export function PowerFeatureCard({
  icon,
  title,
  description,
}: PowerFeatureCardProps) {
  return (
    <div className="flex flex-col items-center text-center px-1">
      <div className="h-[104px] sm:h-[116px] flex items-center justify-center">
        <img
          src={icon}
          alt={title}
          className="max-h-full w-auto object-contain drop-shadow-[0_3px_6px_rgba(22,35,23,0.16)]"
        />
      </div>
      <h3 className="mt-2.5 hm-font-condensed text-[15px] sm:text-[16.5px] font-bold tracking-wide text-[#0f2617] leading-tight uppercase">
        {title}
      </h3>
      <p className="mt-1 text-[12.5px] sm:text-[13px] leading-[1.35] text-[#263729] max-w-[215px]">
        {description}
      </p>
    </div>
  );
}
