export interface NavLinkItem {
  label: string;
  href: string;
}

export interface WhyFeatureItem {
  id: string;
  title: string;
  description: string;
  badgeColor: "green" | "purple" | "orange" | "pink" | "teal" | "gold";
  iconType: "heart-leaf" | "peace" | "mountain" | "heart-sun" | "community" | "sparkles";
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
  accent: "gold" | "pink" | "green";
  tag: string;
}

export interface TribeShowcaseItem {
  id: string;
  archetype: string;
  subtitle: string;
  caption: string;
  image: string;
  imageAlt: string;
  interests: string[];
  accentColor: string;
}

export interface LifestylePanelItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  badge: string;
  accent: "pink" | "green" | "orange" | "gold" | "purple" | "teal";
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  accent: "pink" | "green" | "gold" | "orange";
}

export interface InfoModalContent {
  title: string;
  subtitle: string;
  body: string;
  note: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "#home" },
  { label: "Discover", href: "#discover" },
  { label: "Why Hippie Mates?", href: "#why-hippie-mates" },
  { label: "Community", href: "#community" },
  { label: "About", href: "#about" },
];

export const WHY_FEATURES: WhyFeatureItem[] = [
  {
    id: "meaningful-connections",
    title: "Meaningful Connections",
    description: "Meet authentic souls who value depth, presence, and genuine warmth.",
    badgeColor: "green",
    iconType: "heart-leaf",
  },
  {
    id: "cannabis-friendly",
    title: "Cannabis Friendly",
    description: "A welcoming space that celebrates conscious, plant-positive culture.",
    badgeColor: "purple",
    iconType: "peace",
  },
  {
    id: "adventure-together",
    title: "Adventure Together",
    description: "Explore mountain trails, starry campfires, and spontaneous road trips.",
    badgeColor: "orange",
    iconType: "mountain",
  },
  {
    id: "positive-vibes-only",
    title: "Positive Vibes Only",
    description: "Good energy radiates outward and draws kindred spirits closer.",
    badgeColor: "pink",
    iconType: "heart-sun",
  },
  {
    id: "safe-open-minded",
    title: "Safe & Open Minded",
    description: "Come exactly as you are in a respectful, judgment-free circle.",
    badgeColor: "teal",
    iconType: "community",
  },
  {
    id: "community-that-gets-you",
    title: "A Community That Gets You",
    description: "Built around shared music, nature love, creativity, and slow living.",
    badgeColor: "gold",
    iconType: "sparkles",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: "01",
    title: "Discover Hippie Mates",
    description:
      "Step into a retro-hearted sanctuary designed for free spirits, earth lovers, and conscious companions.",
    accent: "gold",
    tag: "Explore the Vibe",
  },
  {
    stepNumber: "02",
    title: "Join the Community",
    description:
      "Celebrate your passions—from acoustic campfires and botanical wellness to sunlit outdoor wanderings.",
    accent: "pink",
    tag: "Share Your Spark",
  },
  {
    stepNumber: "03",
    title: "Connect with Like-Minded People",
    description:
      "Build lasting friendships, creative collaborations, and soulful connections rooted in kindness.",
    accent: "green",
    tag: "Grow Together",
  },
];

export const TRIBE_SHOWCASE: TribeShowcaseItem[] = [
  {
    id: "trail-wanderer",
    archetype: "The Coastal Trail Explorer",
    subtitle: "Sunrise hikes & ocean mist",
    caption: "Feels most alive where redwoods meet the tide and playlists roll softly at dusk.",
    image: "/images/tribe-1.jpg",
    imageAlt: "Smiling man in wide-brim explorer hat and retro sunglasses in a sunlit coastal pine forest",
    interests: ["Redwood Trails", "Surf & Sun", "Campfire Tea"],
    accentColor: "#f4b926",
  },
  {
    id: "meadow-creator",
    archetype: "The Wildflower Painter",
    subtitle: "Sketchbooks & golden meadows",
    caption: "Collects pressed petals, vintage vinyl, and unhurried Sunday mornings outdoors.",
    image: "/images/tribe-2.jpg",
    imageAlt: "Joyful woman in woven sun hat and round vintage glasses smiling in a golden wildflower meadow",
    interests: ["Botanical Art", "Slow Mornings", "Vinyl Records"],
    accentColor: "#ff2e7e",
  },
  {
    id: "acoustic-soul",
    archetype: "The Campfire Musician",
    subtitle: "Six strings & mountain air",
    caption: "Brings folk melodies, warm harmony, and open-hearted laughter to every gathering.",
    image: "/images/tribe-3.jpg",
    imageAlt: "Friendly musician with acoustic guitar smiling among mountain pine trees at golden hour",
    interests: ["Folk Jams", "Festival Nights", "Stargazing"],
    accentColor: "#f76b1c",
  },
  {
    id: "forest-herbalist",
    archetype: "The Herbal Gardener",
    subtitle: "Plant wisdom & mindful living",
    caption: "Finds peace tending heirloom herbs, sharing stories, and celebrating earth-friendly rituals.",
    image: "/images/tribe-4.jpg",
    imageAlt: "Smiling woman in amber-tinted round glasses holding wildflowers in a sunlit forest clearing",
    interests: ["Herbcraft", "Forest Walks", "Mindful Living"],
    accentColor: "#5cb847",
  },
];

export const HIGH_VIBRATION_INTERESTS: string[] = [
  "Live Acoustic Music",
  "Mountain & Forest Trails",
  "Plant-Positive Culture",
  "Deep Campfire Talks",
  "Art & Vinyl",
  "Stargazing & Van Life",
];

export const LIFESTYLE_PANELS: LifestylePanelItem[] = [
  {
    id: "music-lovers",
    title: "Music Lovers",
    tagline: "Sunset stages & acoustic circles",
    description:
      "From grass-roots folk festivals to vinyl listening nights, rhythm brings our collective together in harmony.",
    image: "/images/lifestyle-music.jpg",
    imageAlt: "Intimate golden-hour outdoor folk music festival in a sunlit mountain meadow with lanterns",
    badge: "Sound & Soul",
    accent: "pink",
  },
  {
    id: "nature-enthusiasts",
    title: "Nature Enthusiasts",
    tagline: "Wildflowers, evergreens & open skies",
    description:
      "Reconnect with mossy trails, mountain overlooks, and golden-hour mornings grounded in the natural world.",
    image: "/images/lifestyle-nature.jpg",
    imageAlt: "Golden sunbeams filtering through tall evergreen forest trees along a wildflower trail",
    badge: "Earth First",
    accent: "green",
  },
  {
    id: "adventure-seekers",
    title: "Adventure Seekers",
    tagline: "Scenic backroads & spontaneous escapes",
    description:
      "Pack light, follow the horizon, and share unforgettable sunrises with people who crave freedom and wonder.",
    image: "/images/hero-couple.jpg",
    imageAlt: "Happy couple smiling in a colorful mountain wildflower meadow surrounded by evergreen peaks",
    badge: "Wander Free",
    accent: "orange",
  },
  {
    id: "cannabis-friendly-culture",
    title: "Cannabis-Friendly Culture",
    tagline: "Conscious, respectful, plant-positive",
    description:
      "A relaxed, stigma-free atmosphere that honors botanical wellness, mindful relaxation, and open conversation.",
    image: "/images/lifestyle-botanical.jpg",
    imageAlt: "Vibrant green hemp leaves surrounded by colorful wildflowers in warm golden sunlight",
    badge: "Green Roots",
    accent: "gold",
  },
  {
    id: "open-minded-people",
    title: "Open-Minded People",
    tagline: "Come curious, stay authentic",
    description:
      "Every story matters here—embrace creativity, kindness, and genuine curiosity without rigid boxes or labels.",
    image: "/images/lifestyle-circle.jpg",
    imageAlt: "Diverse group of smiling friends gathered around a glowing campfire in a twilight forest",
    badge: "Warm Circle",
    accent: "purple",
  },
  {
    id: "meaningful-connections",
    title: "Meaningful Connections",
    tagline: "Beyond small talk into real presence",
    description:
      "Slow down from noisy feeds and nurture relationships sparked by shared laughter, trust, and heart.",
    image: "/images/vibration-campfire.jpg",
    imageAlt: "Two happy people talking warmly beside a glowing campfire under a starry pine-framed sky",
    badge: "Kindred Energy",
    accent: "teal",
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: "authentic-souls",
    title: "Authentic Community",
    description: "Built around real values, creativity, and warm human connection.",
    accent: "pink",
  },
  {
    id: "plant-positive",
    title: "Cannabis Positive",
    description: "Welcoming, respectful space for conscious green culture.",
    accent: "green",
  },
  {
    id: "no-judgment",
    title: "Zero Judgment",
    description: "Express yourself freely with kind, open-hearted people.",
    accent: "orange",
  },
  {
    id: "earth-minded",
    title: "Nature & Good Vibes",
    description: "Inspired by 60s/70s peace, freedom, music, and outdoor spirit.",
    accent: "gold",
  },
];

export const FOOTER_INFO_TOPICS: Record<string, InfoModalContent> = {
  join: {
    title: "Welcome to the Hippie Mates Collective",
    subtitle: "Phase 1 Brand Showcase",
    body: "You are previewing the official Hippie Mates brand landing page. Our interactive community and full platform integration are being prepared for the next release phase.",
    note: "No account creation or external redirect is active on this preview page—stay tuned for our upcoming launch.",
  },
  about: {
    title: "About Hippie Mates",
    subtitle: "Peace • Love • Cannabis • Connection",
    body: "Hippie Mates celebrates retro 60s & 70s warmth, nature-first living, music, and conscious plant-friendly culture—bringing free spirits together around shared values and authentic good vibes.",
    note: "This standalone site introduces the Hippie Mates brand story and visual world.",
  },
  contact: {
    title: "Connect With Us",
    subtitle: "Community Inquiries & Press",
    body: "Want to collaborate, host a gathering, or learn more about the Hippie Mates collective? Reach our brand team at hello@hippiemates.example.",
    note: "Placeholder contact channel for the Phase 1 brand landing preview.",
  },
  privacy: {
    title: "Privacy First Philosophy",
    subtitle: "Respecting Your Journey",
    body: "This Phase 1 marketing landing page does not collect personal registration data, run tracking profiles, or store user submissions.",
    note: "Full privacy documentation will accompany the interactive platform release in Phase 2.",
  },
  terms: {
    title: "Community Guidelines & Terms",
    subtitle: "Kindness & Respect Above All",
    body: "Hippie Mates is rooted in mutual respect, consent, positive vibes, and welcoming inclusivity for all open-minded adults.",
    note: "Complete Terms of Service will be published alongside platform onboarding.",
  },
};
