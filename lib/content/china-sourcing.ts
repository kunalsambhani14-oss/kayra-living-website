export type ChinaSourcingContent = {
  hero: {
    eyebrow: string;
    headline: string;
    headlineItalic?: string;
    sub: string;
    image: { src: string; alt: string };
  };
  storyBlocks: Array<{
    eyebrow: string;
    headline: string;
    body: string[];
    image: { src: string; alt: string };
    layout: "image-left" | "image-right";
  }>;
  tripFeatures: {
    eyebrow: string;
    headline: string;
    items: Array<{ title: string; description: string }>;
  };
  gallery: Array<{ src: string; alt: string }>;
  trust: {
    eyebrow: string;
    headline: string;
    body: string[];
  };
  cta: {
    headline: string;
    body: string;
    applyHref: string;
    whatsappHref: string;
  };
};

export const chinaSourcingContent: ChinaSourcingContent = {
  hero: {
    eyebrow: "The China Sourcing Experience",
    headline: "Factory access",
    headlineItalic: "for the few who design at scale.",
    sub: "Private sourcing trips into the workshops and manufacturing centres of Foshan, Guangzhou, and beyond. For architects, premium residential clients, and hospitality groups.",
    image: {
      src: "https://images.unsplash.com/photo-1604147495798-57beb5d6af73?auto=format&fit=crop&w=2400&q=80",
      alt: "Aerial view of a furniture manufacturing district at dawn",
    },
  },
  storyBlocks: [
    {
      eyebrow: "Why China",
      headline: "Where the craft of scale still lives.",
      body: [
        "Foshan and the surrounding manufacturing belt remain the global heart of upholstery, joinery, and metalwork at a level that does not exist anywhere else. The workshops are family-run, often across three generations.",
        "We have spent over a decade building relationships with the ateliers that take this work seriously — the ones that refuse to copy, that prototype properly, and that understand finishes the way a sculptor understands stone.",
      ],
      image: {
        src: "https://images.unsplash.com/photo-1601979989957-7d68b1a6c6c0?auto=format&fit=crop&w=1600&q=80",
        alt: "Craftsman finishing wood in a Foshan atelier",
      },
      layout: "image-right",
    },
    {
      eyebrow: "The Experience",
      headline: "Private, guided, and shaped to your project.",
      body: [
        "Every sourcing trip is curated to the scale and intent of the work — a single residence asks for one rhythm, a hospitality commission another. We design the itinerary around what your project actually needs to resolve.",
        "Days move at the pace of considered selection. The studio arranges every appointment, every transfer, every translation. You arrive at workshops prepared for you — samples laid out, prototypes ready, decision-makers present.",
        "The goal is to leave with a small number of correct relationships and resolved specifications, not a long list of options.",
      ],
      image: {
        src: "https://images.unsplash.com/photo-1581087707319-72167beed52f?auto=format&fit=crop&w=1600&q=80",
        alt: "Workshop interior with materials and prototypes",
      },
      layout: "image-left",
    },
  ],
  tripFeatures: {
    eyebrow: "Included",
    headline: "What a sourcing trip resolves.",
    items: [
      {
        title: "Vetted Workshop Access",
        description:
          "Private appointments at ateliers that do not work with retail buyers. Decision-makers in the room.",
      },
      {
        title: "Material & Finish Selection",
        description:
          "Sample reviews on-site. Bespoke finishes, fabric specification, and joinery details agreed in person.",
      },
      {
        title: "Project-Specific Curation",
        description:
          "Itinerary, workshops, and sourcing focus are shaped to the scale and intent of your commission.",
      },
      {
        title: "Prototyping Oversight",
        description:
          "We oversee prototype rounds after the trip — iterating until every piece is correct.",
      },
      {
        title: "Logistics & Quality",
        description:
          "Pre-shipment inspections, consolidation, freight, and customs handled end-to-end by the studio.",
      },
      {
        title: "Discretion & Hosting",
        description:
          "Confidential by default. Hotel, transfers, meals, and translation arranged in advance.",
      },
    ],
  },
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1601979989957-7d68b1a6c6c0?auto=format&fit=crop&w=1400&q=80",
      alt: "Workshop joinery detail",
    },
    {
      src: "https://images.unsplash.com/photo-1581087707319-72167beed52f?auto=format&fit=crop&w=1400&q=80",
      alt: "Atelier interior",
    },
    {
      src: "https://images.unsplash.com/photo-1611117775350-ac3950990985?auto=format&fit=crop&w=1400&q=80",
      alt: "Craftsman hands at work",
    },
    {
      src: "https://images.unsplash.com/photo-1604147495798-57beb5d6af73?auto=format&fit=crop&w=1400&q=80",
      alt: "Manufacturing district landscape",
    },
  ],
  trust: {
    eyebrow: "Discretion",
    headline: "How we work, quietly.",
    body: [
      "We do not publish supplier lists. We do not work with clients whose pricing pressure would compromise the workshops we have spent years cultivating.",
      "Sourcing trips are by application and accepted selectively, based on the nature of the project and the fit with the studio. Every client signs a brief mutual confidentiality agreement before the trip is confirmed.",
    ],
  },
  cta: {
    headline: "Apply for a sourcing trip.",
    body: "Trips are private and shaped to your project. Submit a short application and the studio will respond within a few working days.",
    applyHref: "/contact",
    whatsappHref:
      "https://wa.me/919111239992?text=Hello%20Kayra%20Living%2C%20I%27d%20like%20to%20apply%20for%20a%20sourcing%20trip.",
  },
};
