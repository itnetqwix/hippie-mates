export const HIPPIE_MATES_ASSETS = {
  branding: {
    headerBadge: "/assets/hippie-mates/hippie-mates-circle-logo.png",
    footerBadge: "/assets/hippie-mates/hippie-mates-circle-logo.png",
    heroFloralEmblem: "/assets/hippie-mates/hero-floral-emblem-clean.png",
    ripskisHeroBadge: "/assets/hippie-mates/ripskis-hero-badge.png",
    ripskisPromoCircle: "/assets/hippie-mates/ripskis-promo-circle.png",
  },
  photography: {
    heroScene: "/assets/hippie-mates/hero-scene-clean.jpg",
    phoneLunaPortrait: "/assets/hippie-mates/phone-luna-clean.jpg",
    matchWoman: "/assets/hippie-mates/match-woman.png",
    matchMan: "/assets/hippie-mates/match-man.png",
    chatAvatar: "/assets/hippie-mates/chat-avatar.png",
    campfireNight: "/assets/hippie-mates/campfire-night.png",
    communityGroup: "/assets/hippie-mates/community-group.png",
    event420: "/assets/hippie-mates/event-420.png",
    eventFullMoon: "/assets/hippie-mates/event-fullmoon.png",
    promoTieDye: "/assets/hippie-mates/promo-tiedye-clean.jpg",
  },
  powerIcons: {
    meaningful: "/assets/hippie-mates/power-meaningful.png",
    cannabis: "/assets/hippie-mates/power-cannabis.png",
    adventure: "/assets/hippie-mates/power-adventure.png",
    positive: "/assets/hippie-mates/power-positive.png",
    safe: "/assets/hippie-mates/power-safe.png",
    community: "/assets/hippie-mates/power-community.png",
  },
  decor: {
    flowersLeft: "/assets/hippie-mates/decor-flowers-left.png",
    flowersRight: "/assets/hippie-mates/decor-flowers-right.png",
  },
  groupIcons: {
    vanLife: "/assets/hippie-mates/group-vanlife.png",
    cannabis: "/assets/hippie-mates/group-cannabis.png",
    yoga: "/assets/hippie-mates/group-yoga.png",
    music: "/assets/hippie-mates/group-music.png",
  },
  trustIcons: {
    realPeople: "/assets/hippie-mates/trust-real.png",
    verified: "/assets/hippie-mates/trust-verified.png",
    privacy: "/assets/hippie-mates/trust-privacy.png",
    noJudgment: "/assets/hippie-mates/trust-judgment.png",
    builtOnRipskis: "/assets/hippie-mates/trust-ripskis.png",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "#top", active: true },
  { label: "Discover", href: "#discover", active: false },
  { label: "Matches", href: "#matches", active: false },
  { label: "Community", href: "#community", active: false },
  { label: "Events", href: "#events", active: false },
  { label: "Shop", href: "#promo", active: false },
] as const;

export const POWER_FEATURES = [
  {
    id: "meaningful",
    icon: HIPPIE_MATES_ASSETS.powerIcons.meaningful,
    title: "MEANINGFUL CONNECTIONS",
    description:
      "Meet authentic souls who value depth, presence, and genuine warmth.",
  },
  {
    id: "cannabis",
    icon: HIPPIE_MATES_ASSETS.powerIcons.cannabis,
    title: "CANNABIS FRIENDLY",
    description:
      "A welcoming space that celebrates conscious, plant-positive culture.",
  },
  {
    id: "adventure",
    icon: HIPPIE_MATES_ASSETS.powerIcons.adventure,
    title: "ADVENTURE TOGETHER",
    description:
      "Explore mountain trails, starry campfires, and spontaneous road trips.",
  },
  {
    id: "positive",
    icon: HIPPIE_MATES_ASSETS.powerIcons.positive,
    title: "POSITIVE VIBES ONLY",
    description:
      "Good energy radiates outward and draws kindred spirits closer.",
  },
  {
    id: "safe",
    icon: HIPPIE_MATES_ASSETS.powerIcons.safe,
    title: "SAFE & OPEN MINDED",
    description:
      "Come exactly as you are in a respectful, judgment-free circle.",
  },
  {
    id: "community",
    icon: HIPPIE_MATES_ASSETS.powerIcons.community,
    title: "A COMMUNITY THAT GETS YOU",
    description:
      "Built around shared music, nature love, creativity, and slow living.",
  },
] as const;

export const GROUPS_DATA = [
  {
    id: "van-life",
    name: "Van Life Tribe",
    members: "2.4k members",
    icon: HIPPIE_MATES_ASSETS.groupIcons.vanLife,
  },
  {
    id: "cannabis-culture",
    name: "Cannabis Culture",
    members: "3.7k members",
    icon: HIPPIE_MATES_ASSETS.groupIcons.cannabis,
  },
  {
    id: "yoga-meditation",
    name: "Yoga & Meditation",
    members: "1.8k members",
    icon: HIPPIE_MATES_ASSETS.groupIcons.yoga,
  },
  {
    id: "music-lovers",
    name: "Music Lovers",
    members: "2.1k members",
    icon: HIPPIE_MATES_ASSETS.groupIcons.music,
  },
] as const;

export const EVENTS_DATA = [
  {
    id: "420-festival",
    month: "JUN",
    day: "7",
    title: "420 Festival",
    location: "Red Rocks, CO",
    tags: "Music • Art • Plant Culture",
    image: HIPPIE_MATES_ASSETS.photography.event420,
  },
  {
    id: "full-moon-smoke",
    month: "JUN",
    day: "21",
    title: "Full Moon Smoke",
    location: "Joshua Tree, CA",
    tags: "Bonfire • Connection • Stars",
    image: HIPPIE_MATES_ASSETS.photography.eventFullMoon,
  },
] as const;

export const TRUST_ITEMS = [
  {
    id: "real",
    icon: HIPPIE_MATES_ASSETS.trustIcons.realPeople,
    title: "100% REAL PEOPLE",
    description: "No bots. No fake profiles. Just real hippie hearts.",
  },
  {
    id: "verified",
    icon: HIPPIE_MATES_ASSETS.trustIcons.verified,
    title: "VERIFIED MEMBERS",
    description: "Profiles are verified to keep our tribe safe and real.",
  },
  {
    id: "privacy",
    icon: HIPPIE_MATES_ASSETS.trustIcons.privacy,
    title: "PRIVACY FIRST",
    description: "Your data is yours. We respect your journey.",
  },
  {
    id: "judgment",
    icon: HIPPIE_MATES_ASSETS.trustIcons.noJudgment,
    title: "NO JUDGMENT",
    description: "Be yourself, love freely, and belong here.",
  },
  {
    id: "ripskis",
    icon: HIPPIE_MATES_ASSETS.trustIcons.builtOnRipskis,
    title: "BUILT ON RIPSKIS",
    description: "A free cannabis-friendly platform for conscious communities.",
  },
] as const;
