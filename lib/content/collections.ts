export type CollectionCategory = "sofas" | "beds" | "dining" | "custom" | "luxury";

export type CollectionItem = {
  title: string;
  slug: string;
  category: CollectionCategory;
  categoryLabel: string;
  heroImage: { src: string; alt: string };
  description: string;
  story: string[];
  images: Array<{ src: string; alt: string }>;
  featured: boolean;
};

export type CollectionsPageContent = {
  eyebrow: string;
  headline: string;
  intro: string;
};

export const collectionsPageContent: CollectionsPageContent = {
  eyebrow: "Collections",
  headline: "Furniture considered\nin every detail.",
  intro:
    "An edit of sofas, beds, dining pieces, and bespoke commissions — each designed for permanence, not trend.",
};

export const COLLECTION_CATEGORIES: Array<{ value: CollectionCategory | "all"; label: string }> = [
  { value: "all", label: "All" },
  { value: "sofas", label: "Sofas" },
  { value: "beds", label: "Beds" },
  { value: "dining", label: "Dining" },
  { value: "custom", label: "Bespoke" },
  { value: "luxury", label: "Luxury Pieces" },
];

export const collections: CollectionItem[] = [
  {
    title: "Atelier Sofa Series",
    slug: "atelier-sofas",
    category: "sofas",
    categoryLabel: "Sofas",
    heroImage: {
      src: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1600&q=80",
      alt: "Low-profile linen sofa in a sunlit room",
    },
    description:
      "Deep-seated, low-profile forms upholstered in natural linen, Belgian cotton, and hand-washed velvets. The Atelier series prioritises sitting geometry — how the body settles, how the frame reads across a room.",
    story: [
      "The Atelier series began as a commission for a Bandra residence that needed a sofa capable of anchoring a twelve-metre living room without announcing itself.",
      "We worked through seventeen prototypes before settling on the current seat depth and cushion construction. The result is a sofa you sink into without disappearing — upright enough for conversation, deep enough for an evening.",
      "Available in a curated palette of natural linen, Belgian cotton, and hand-washed velvet. Custom dimensions and fabric on request.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
        alt: "Atelier sofa in full room",
      },
      {
        src: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80",
        alt: "Cushion and arm detail",
      },
      {
        src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
        alt: "Fabric swatch detail",
      },
    ],
    featured: true,
  },
  {
    title: "Solène Bed Collection",
    slug: "solene-beds",
    category: "beds",
    categoryLabel: "Beds",
    heroImage: {
      src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
      alt: "Upholstered bed in a soft neutral palette",
    },
    description:
      "The Solène collection rethinks the bed as the architectural centrepiece of a room — a headboard that reads like a built element, upholstery that wears like a material, not a finish.",
    story: [
      "Solène was named for the quality of light in a bedroom around six in the morning — before the day begins, when space and silence feel most personal.",
      "The headboard profiles are drawn from mid-century residential architecture: clean horizontals, considered proportions. Each is hand-buttoned and available in natural velvet, linen, or boucle.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
        alt: "Solène bed in bedroom setting",
      },
      {
        src: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
        alt: "Headboard detail",
      },
      {
        src: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
        alt: "Bedside and linen styling",
      },
    ],
    featured: true,
  },
  {
    title: "Maison Dining Edit",
    slug: "maison-dining",
    category: "dining",
    categoryLabel: "Dining",
    heroImage: {
      src: "https://images.unsplash.com/photo-1615875605825-5eb9bb5d52ac?auto=format&fit=crop&w=1600&q=80",
      alt: "Dining table set with linen and ceramics",
    },
    description:
      "A considered collection of dining tables, chairs, and sideboards designed for the way people actually gather — generous in dimension, refined in material, unobtrusive in form.",
    story: [
      "The Maison edit is built around the conviction that a dining table is where a household becomes a home. The proportions are generous — never cramped — and every chair is designed to be sat in for three hours.",
      "Tables are available in solid walnut, travertine-top, and black marble with custom leg profiles. Chairs in natural oak, bent-cane backs, and upholstered seats.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
        alt: "Dining table from above",
      },
      {
        src: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80",
        alt: "Chair detail in warm light",
      },
      {
        src: "https://images.unsplash.com/photo-1556020685-ae41abfc9365?auto=format&fit=crop&w=1200&q=80",
        alt: "Sideboard and dining setting",
      },
    ],
    featured: true,
  },
  {
    title: "Bespoke Commissions",
    slug: "bespoke",
    category: "custom",
    categoryLabel: "Bespoke",
    heroImage: {
      src: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1600&q=80",
      alt: "Hand-finished walnut cabinet detail",
    },
    description:
      "For clients, architects, and designers who require something that cannot be catalogued — furniture made to the precise demands of a space, a material palette, or a way of living.",
    story: [
      "Bespoke work at Kayra begins with a conversation about the room, not the piece. We spend time understanding how a space is used, what materials already exist in it, and what the client reaches for when they describe home.",
      "From initial brief to installation, commissions take twelve to twenty-two weeks. We work with a network of master craftspeople across India and Foshan who have been refining the same techniques across generations.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1611117775350-ac3950990985?auto=format&fit=crop&w=1200&q=80",
        alt: "Craftsman finishing walnut joint",
      },
      {
        src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
        alt: "Bespoke cabinet in room",
      },
      {
        src: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
        alt: "Detail of joinery and material",
      },
    ],
    featured: false,
  },
  {
    title: "Meridian Armchairs",
    slug: "meridian-armchairs",
    category: "luxury",
    categoryLabel: "Luxury Pieces",
    heroImage: {
      src: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1600&q=80",
      alt: "Sculptural armchair in warm ambient light",
    },
    description:
      "Statement seating for rooms that have already been resolved — the Meridian series offers form with a point of view, without competing with the architecture around it.",
    story: [
      "The Meridian armchair was designed to be the last thing a room needs. Its silhouette borrows from the vocabulary of 1950s Italian design but reads entirely contemporary in proportion.",
      "Hand-carved solid frames in natural oak or dark walnut. Upholstered in our curated range of natural velvets and linens, or in client-specified fabric.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=1200&q=80",
        alt: "Meridian chair from front",
      },
      {
        src: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?auto=format&fit=crop&w=1200&q=80",
        alt: "Chair in room context",
      },
      {
        src: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=1200&q=80",
        alt: "Frame and upholstery detail",
      },
    ],
    featured: false,
  },
  {
    title: "Opus Storage",
    slug: "opus-storage",
    category: "custom",
    categoryLabel: "Bespoke",
    heroImage: {
      src: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=80",
      alt: "Floor-to-ceiling storage wall in oak and glass",
    },
    description:
      "Integrated storage conceived as architecture — wall units, wardrobes, and credenzas that resolve a room's function while adding material presence.",
    story: [
      "The Opus series emerged from a client brief that asked for storage that could disappear when the door is shut and reveal something beautiful when it is open. The result is a modular system that adapts to any floor plan.",
      "Available in solid oak, walnut, lacquered MDF, and brass-inlaid options. Custom heights, widths, and internal configurations — designed to brief.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1200&q=80",
        alt: "Opus wardrobe open",
      },
      {
        src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80",
        alt: "Interior shelf detail",
      },
      {
        src: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?auto=format&fit=crop&w=1200&q=80",
        alt: "Credenza in dining space",
      },
    ],
    featured: false,
  },
];

export function getCollectionBySlug(slug: string): CollectionItem | undefined {
  return collections.find((c) => c.slug === slug);
}
