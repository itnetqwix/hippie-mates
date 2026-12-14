"use client";

import React, { useState } from "react";
import { FOOTER_INFO_TOPICS, type InfoModalContent } from "@/lib/landing-data";
import { JoinPreviewModal } from "@/components/ui/JoinPreviewModal";
import { Navbar } from "@/components/sections/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyHippieMatesSection } from "@/components/sections/WhyHippieMatesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { FindYourTribeSection } from "@/components/sections/FindYourTribeSection";
import { HighVibrationSection } from "@/components/sections/HighVibrationSection";
import { CommunityLifestyleSection } from "@/components/sections/CommunityLifestyleSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { FooterSection } from "@/components/sections/FooterSection";

export function LandingPageClient() {
  const [modalContent, setModalContent] = useState<InfoModalContent | null>(null);

  const openInfoTopic = (topicKey: "about" | "contact" | "privacy" | "terms") => {
    setModalContent(FOOTER_INFO_TOPICS[topicKey]);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#091d10]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WhyHippieMatesSection />
        <HowItWorksSection />
        <FindYourTribeSection />
        <HighVibrationSection />
        <CommunityLifestyleSection />
        <FinalCtaSection />
      </main>
      <FooterSection onOpenTopic={openInfoTopic} />
      <JoinPreviewModal
        content={modalContent}
        onClose={() => setModalContent(null)}
      />
    </div>
  );
}
