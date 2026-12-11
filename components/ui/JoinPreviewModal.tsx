"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Sparkles, X } from "lucide-react";
import type { InfoModalContent } from "@/lib/landing-data";
import { PeaceSymbolIcon } from "@/components/ui/RetroIllustrations";

interface JoinPreviewModalProps {
  content: InfoModalContent | null;
  onClose: () => void;
}

export function JoinPreviewModal({ content, onClose }: JoinPreviewModalProps) {
  useEffect(() => {
    if (!content) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06150b]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="hm-modal-title"
      onClick={onClose}
    >
      <div
        className="hm-parchment relative w-full max-w-lg overflow-hidden rounded-[2.25rem] border-3 border-[#ffd95e] p-6 text-[#162a1b] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#162a1b]/10 text-[#162a1b] transition hover:bg-[#162a1b]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3d8b]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3.5">
          <div className="relative h-14 w-14 shrink-0">
            <Image
              src="/images/hippie-mates-logo.png"
              alt="Hippie Mates emblem"
              fill
              className="object-contain"
              sizes="56px"
            />
          </div>
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#ff3d8b]">
              <Sparkles className="h-3.5 w-3.5 text-[#ff7a29]" />
              {content.subtitle}
            </p>
            <h3
              id="hm-modal-title"
              className="font-display text-2xl font-bold leading-tight text-[#162a1b] sm:text-3xl"
            >
              {content.title}
            </h3>
          </div>
        </div>

        <p className="mt-5 text-sm font-medium leading-relaxed text-[#2c4231] sm:text-base">
          {content.body}
        </p>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border-2 border-[#162a1b]/10 bg-[#fffaf0] p-4">
          <PeaceSymbolIcon className="mt-0.5 h-5 w-5 shrink-0" color="#ff7a29" strokeWidth={2.5} />
          <p className="text-xs font-medium leading-relaxed text-[#4b6150] sm:text-sm">
            {content.note}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#ff3d8b] to-[#ff7a29] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3d8b]"
          >
            Keep Exploring
          </button>
        </div>
      </div>
    </div>
  );
}
