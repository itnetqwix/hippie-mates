import React from "react";
import { HippieHeader } from "./HippieHeader";
import { HippieHero } from "./HippieHero";
import { WhyHippieMates } from "./WhyHippieMates";
import { HighVibrationMatch } from "./HighVibrationMatch";
import { ConversationPreview } from "./ConversationPreview";
import { CommunitySection } from "./CommunitySection";
import { GroupsSection } from "./GroupsSection";
import { EventsSection } from "./EventsSection";
import { PromoPanel } from "./PromoPanel";
import { TrustBadges } from "./TrustBadges";
import { HippieFooter } from "./HippieFooter";

export function HippieMatesNewPage() {
  return (
    <div className="hm-new-root min-h-screen flex flex-col bg-[#082A19] text-[#FFF4DA]">
      {/* SECTION 1: Header */}
      <HippieHeader />

      {/* SECTION 2 & 3: Hero + Mobile Dating Preview */}
      <main className="flex-1">
        <HippieHero />

        {/* SECTIONS 4-8: Asymmetric Main Body + 4-Card Lower Row */}
        <div className="hm-lower-band pb-4 pt-2">
          <div className="max-w-[1220px] mx-auto px-3 sm:px-4 space-y-3">
            {/* Upper Split: Left Cream Why Hippie Mates (~62%) + Right Stacked Match & Chat (~38%) */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.68fr_1fr] gap-3 items-stretch">
              <div>
                <WhyHippieMates />
              </div>
              <div className="flex flex-col gap-3">
                <HighVibrationMatch />
                <div className="flex-1 flex flex-col">
                  <ConversationPreview />
                </div>
              </div>
            </div>

            {/* Lower Row: 4 Cards (Community, Groups, Events, Love Freely Promo) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.08fr_0.82fr_1.08fr_1.02fr] gap-3 items-stretch">
              <CommunitySection />
              <GroupsSection />
              <EventsSection />
              <PromoPanel />
            </div>
          </div>
        </div>

        {/* SECTION 9: Trust Badges */}
        <TrustBadges />
      </main>

      {/* SECTION 10: Footer */}
      <HippieFooter />
    </div>
  );
}
