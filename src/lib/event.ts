export const EVENT = {
  organization: "Western Kenya University Students Association",
  organizationShort: "WUSA",
  eventName: "WUSA Mulembe Retreat 2026",
  tagline: "Unity • Leadership • Empowerment",
  theme: "WUSA – United for a Greater Western Kenya.",
  dateLong: "Saturday, 5 December 2026",
  dateShort: "5 December 2026",
  time: "10:00 AM EAT",
  timezone: "Africa/Nairobi (EAT, UTC+3)",
  targetISO: "2026-12-05T10:00:00+03:00",
  venue: "The Farm Hotel",
  counties: ["Kakamega", "Bungoma", "Vihiga", "Busia", "Trans Nzoia"],
  formUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSc3cZ3fxb6NV3vVKczIr7wQ-tqjLN0H6Rv2U5stYhHNjJdLPg/viewform?pli=1",
  formEmbedUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSc3cZ3fxb6NV3vVKczIr7wQ-tqjLN0H6Rv2U5stYhHNjJdLPg/viewform?embedded=true",
  slogan: "COME ONE, COME ALL!",
} as const;

export const TARGET_TIME = new Date(EVENT.targetISO).getTime();

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About the Retreat", href: "#about" },
  { label: "Event Highlights", href: "#highlights" },
  { label: "Venue", href: "#venue" },
  { label: "Contact", href: "#contact" },
] as const;

export const IMAGES = {
  hero: {
    src: "/images/wusa-student-unity.webp",
    alt: "A joyful group of university-age students standing together outdoors, smiling and celebrating their shared community.",
  },
  culture: {
    src: "/images/western-kenya-culture.webp",
    alt: "Traditional cultural performers in colourful attire celebrating Western Kenyan heritage through dance and music.",
  },
  networking: {
    src: "/images/wusa-student-networking.webp",
    alt: "University students sitting together outdoors in a collaborative leadership and networking discussion.",
  },
  food: {
    src: "/images/wusa-cultural-food.webp",
    alt: "A generous spread of traditional African food served with fresh produce and cultural hospitality.",
  },
  busa: {
    src: "/images/wusa-busa-hospitality.webp",
    alt: "Traditional busa served in a cultural hospitality setting.",
  },
  venue: {
    src: "/images/wusa-retreat-venue.webp",
    alt: "A green outdoor hospitality garden with mature trees and space for an inviting daytime gathering.",
  },
} as const;

export type County = {
  name: string;
  nickname: string;
  note: string;
  motif: "sun" | "drum" | "hills" | "basket" | "mountain";
};
