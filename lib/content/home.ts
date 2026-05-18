/**
 * Static fallback content for the Home page.
 * Shape mirrors the Sanity `homePage` singleton so the components
 * are CMS-ready in P3+ with no API change.
 */

export type HomeContent = {
  hero: {
    eyebrow: string;
    headline: string;
    headlineItalic: string;
    sub: string;
    imageSrc: string;
    imageAlt: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  introduction: {
    eyebrow: string;
    headline: string;
    paragraphs: string[];
    statement: string;
  };
  featuredCollections: {
    eyebrow: string;
    headline: string;
    sub: string;
    items: Array<{
      title: string;
      category: string;
      imageSrc: string;
      imageAlt: string;
      href: string;
    }>;
  };
  inspiration: {
    eyebrow: string;
    headline: string;
    images: Array<{
      src: string;
      alt: string;
      span: "tall" | "wide" | "square";
    }>;
  };
  craftsmanship: {
    eyebrow: string;
    headline: string;
    body: string;
    imageSrc: string;
    imageAlt: string;
    bullets: string[];
  };
  chinaTeaser: {
    eyebrow: string;
    headline: string;
    sub: string;
    body: string;
    imageSrc: string;
    imageAlt: string;
    href: string;
  };
  testimonials: {
    eyebrow: string;
    headline: string;
    items: Array<{
      quote: string;
      name: string;
      role: string;
    }>;
  };
  consultationCta: {
    eyebrow: string;
    headline: string;
    sub: string;
    whatsappHref: string;
    consultationHref: string;
  };
};

export const homeContent: HomeContent = {
  hero: {
    eyebrow: "Kayra Living",
    headline: "Furniture and interiors,",
    headlineItalic: "made to outlast trend.",
    sub: "A studio shaping premium residential spaces — bespoke furniture, considered sourcing, interior direction.",
    imageSrc:
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=3000&q=92",
    imageAlt: "Warm-toned living room with curved sofa, stone walls, and evening light",
    primaryCta: { label: "Explore Collections", href: "/collections" },
    secondaryCta: { label: "Book a Consultation", href: "/contact" },
  },
  introduction: {
    eyebrow: "The Studio",
    headline: "Built around the long view.",
    paragraphs: [
      "Kayra Living designs and curates furniture for residences that should feel inevitable rather than decorated. We work in the languages of proportion, texture, and restraint.",
      "Each piece — bespoke, sourced, or styled — is selected for the way it ages. Clients return for continuity, not trend.",
    ],
    statement:
      "Form that lasts. Material that softens with time. Space that breathes.",
  },
  featuredCollections: {
    eyebrow: "Collections",
    headline: "Considered pieces, made to live with.",
    sub: "A growing edit of sofas, beds, dining, and bespoke commissions.",
    items: [
      {
        title: "Atelier Sofa Series",
        category: "Sofas",
        imageSrc:
          "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Low-profile linen sofa in a sunlit room",
        href: "/collections/atelier-sofas",
      },
      {
        title: "Solène Bed Collection",
        category: "Beds",
        imageSrc:
          "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Upholstered bed in a soft neutral palette",
        href: "/collections/solene-beds",
      },
      {
        title: "Maison Dining Edit",
        category: "Dining",
        imageSrc:
          "https://images.unsplash.com/photo-1615875605825-5eb9bb5d52ac?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Dining table set with linen and ceramics",
        href: "/collections/maison-dining",
      },
      {
        title: "Bespoke Commissions",
        category: "Custom",
        imageSrc:
          "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1400&q=80",
        imageAlt: "Detail of a hand-finished walnut cabinet",
        href: "/collections/bespoke",
      },
    ],
  },
  inspiration: {
    eyebrow: "Inspiration",
    headline: "The interiors we keep returning to.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1618219944342-824e40a13285?auto=format&fit=crop&w=900&q=80",
        alt: "Warm minimalist living room",
        span: "tall",
      },
      {
        src: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80",
        alt: "Stone hearth detail",
        span: "wide",
      },
      {
        src: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=900&q=80",
        alt: "Reading nook with linen curtains",
        span: "square",
      },
      {
        src: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80",
        alt: "Olive branch against limewashed wall",
        span: "tall",
      },
    ],
  },
  craftsmanship: {
    eyebrow: "Craftsmanship",
    headline: "Made by hand. Engineered to last decades.",
    body: "Our pieces are produced in small batches by ateliers who specialise in joinery, upholstery, and natural finishes. We oversee every stage — from frame selection to the final hand-rubbed patina.",
    imageSrc:
      "https://images.unsplash.com/photo-1611117775350-ac3950990985?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "Craftsman's hands working a walnut joint",
    bullets: [
      "Solid-frame construction",
      "Hand-finished joinery",
      "Natural fibres and oils",
      "Lifetime restoration",
    ],
  },
  chinaTeaser: {
    eyebrow: "The China Sourcing Experience",
    headline: "Factory access for the few who design at scale.",
    sub: "Architects · Premium Residential · Hospitality",
    body: "Guided sourcing trips into the workshops and manufacturing centres of Foshan, Guangzhou, and beyond. Material selection, customisation, supplier vetting — all under the studio's discretion.",
    imageSrc:
      "https://images.unsplash.com/photo-1604147495798-57beb5d6af73?auto=format&fit=crop&w=2000&q=80",
    imageAlt: "Aerial view of a vast furniture manufacturing district",
    href: "/china-sourcing",
  },
  testimonials: {
    eyebrow: "In Their Words",
    headline: "A reputation built quietly, by the people we work with.",
    items: [
      {
        quote:
          "Kayra brought a sensibility we had only seen in European studios — and a level of execution we hadn't.",
        name: "Aisha Mahajan",
        role: "Principal, Mahajan & Associates",
      },
      {
        quote:
          "Our sourcing trip changed the way we specify furniture. The studio's relationships are decades deep.",
        name: "Rohit Bansal",
        role: "Architect, RB Studio",
      },
      {
        quote:
          "Three years on, the pieces look better than the day they arrived.",
        name: "Naina K.",
        role: "Residential Client",
      },
    ],
  },
  consultationCta: {
    eyebrow: "Begin",
    headline: "A conversation, before a commission.",
    sub: "Our work begins with understanding how you live. Speak with the studio over WhatsApp, or schedule a private consultation.",
    whatsappHref:
      "https://wa.me/919111239992?text=Hello%20Kayra%20Living%2C%20I%27d%20like%20to%20speak%20about%20a%20project.",
    consultationHref: "/contact",
  },
};
