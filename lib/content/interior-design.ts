export type InteriorDesignContent = {
  hero: {
    eyebrow: string;
    headline: string;
    headlineItalic?: string;
    sub: string;
    image: { src: string; alt: string };
  };
  approach: {
    eyebrow: string;
    headline: string;
    body: string[];
    steps: Array<{ title: string; description: string }>;
  };
  moodboard: {
    eyebrow: string;
    headline: string;
    images: Array<{ src: string; alt: string }>;
  };
  featuredProjects: {
    eyebrow: string;
    headline: string;
    slugs: string[];
  };
  cta: {
    headline: string;
    body: string;
    whatsappHref: string;
    consultationHref: string;
  };
};

export const interiorDesignContent: InteriorDesignContent = {
  hero: {
    eyebrow: "Interior Design",
    headline: "Spaces resolved",
    headlineItalic: "down to the last detail.",
    sub: "Full interior direction for private residences, second homes, and considered commercial spaces — from architectural liaison to final styling.",
    image: {
      src: "https://images.unsplash.com/photo-1600210491892-03d54078a1a6?auto=format&fit=crop&w=2400&q=80",
      alt: "Warm-toned living room with custom furniture and natural light",
    },
  },
  approach: {
    eyebrow: "The Approach",
    headline: "A studio process, not a service.",
    body: [
      "We work with a small number of clients each year. Every interior is approached as a single, cohesive object — material, proportion, and light considered against the way a household actually lives in a room.",
      "The process is unhurried. We refuse briefs that demand speed over resolution. The result is a home that does not need to be redecorated.",
    ],
    steps: [
      {
        title: "Discover",
        description:
          "We begin in conversation — about how you live, the rooms you reach for, the materials you trust. No drawings yet.",
      },
      {
        title: "Direct",
        description:
          "Material palette, proportion language, and a written design intent. Architecture liaison if the shell is still in construction.",
      },
      {
        title: "Source",
        description:
          "Bespoke commissions, curated archive pieces, and direct workshop sourcing. Sample reviews on-site, never in isolation.",
      },
      {
        title: "Install",
        description:
          "Final styling. Lighting, textile, and object placement — the layer that makes a finished interior feel inhabited.",
      },
    ],
  },
  moodboard: {
    eyebrow: "Moodboard",
    headline: "The visual language we return to.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80",
        alt: "Stone hearth and natural light",
      },
      {
        src: "https://images.unsplash.com/photo-1618219944342-824e40a13285?auto=format&fit=crop&w=1200&q=80",
        alt: "Warm minimalist living room",
      },
      {
        src: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80",
        alt: "Reading nook with linen curtains",
      },
      {
        src: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80",
        alt: "Olive branch against limewashed wall",
      },
      {
        src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=80",
        alt: "Material detail in soft light",
      },
      {
        src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        alt: "Upholstery detail close-up",
      },
    ],
  },
  featuredProjects: {
    eyebrow: "Recent Interiors",
    headline: "A few of the homes we have shaped.",
    slugs: ["bandra-residence", "orchid-villa", "alibag-weekend-house"],
  },
  cta: {
    headline: "Begin with a conversation.",
    body: "We take a small number of new commissions each quarter. If you are considering an interior project, speak with the studio.",
    whatsappHref:
      "https://wa.me/919111239992?text=Hello%20Kayra%20Living%2C%20I%27d%20like%20to%20discuss%20an%20interior%20project.",
    consultationHref: "/contact",
  },
};
