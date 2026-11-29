export const siteConfig = {
  name: "RAYBUILD GROUP",
  legalName: "Raybuild Multi-Sector Enterprises",
  phone: "+91 9930555402",
  whatsapp: "919930555402",
  email: "beloshetushar@gmail.com",
  address:
    "805, 8th Floor, Om Sainath SRA CHS LTD, Sant Gadage Maharaj Marg, Kapad Bazar, Mahim, Mumbai – 400016.",
  gstNumber: "27BKXPB9080R1Z0",
  solarUrl: process.env.NEXT_PUBLIC_SOLAR_URL || "/solar",
  constructionUrl: process.env.NEXT_PUBLIC_CONSTRUCTION_URL || "/construction",
  social: {
    instagram: "[INSTAGRAM URL]",
    facebook: "[FACEBOOK URL]",
    youtube: "[YOUTUBE URL]",
    linkedin: "[LINKEDIN URL]",
    x: "[X/TWITTER URL]",
  },
} as const;

export const divisions = {
  solar: { key: "solar", name: "Raybuild Solar", href: "/solar" },
  construction: { key: "construction", name: "Raybuild Construction", href: "/construction" },
} as const;
