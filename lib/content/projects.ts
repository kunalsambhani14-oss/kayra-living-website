export type ProjectType = "residential" | "installation" | "interior" | "sourcing";

export type ProjectItem = {
  title: string;
  slug: string;
  type: ProjectType;
  typeLabel: string;
  location: string;
  completionYear: number;
  heroImage: { src: string; alt: string };
  summary: string;
  narrative: string[];
  images: Array<{ src: string; alt: string }>;
  featured: boolean;
};

export type ProjectsPageContent = {
  eyebrow: string;
  headline: string;
  intro: string;
};

export const projectsPageContent: ProjectsPageContent = {
  eyebrow: "Projects",
  headline: "Spaces that outlast\nthe moment they were made.",
  intro:
    "A portfolio of residential interiors, furniture installations, and sourcing commissions — each resolved to a single, coherent vision.",
};

export const projects: ProjectItem[] = [
  {
    title: "Bandra Residence",
    slug: "bandra-residence",
    type: "residential",
    typeLabel: "Residential",
    location: "Mumbai",
    completionYear: 2023,
    heroImage: {
      src: "https://images.unsplash.com/photo-1618219944342-824e40a13285?auto=format&fit=crop&w=2000&q=80",
      alt: "Warm minimalist living room in Mumbai residence",
    },
    summary:
      "A complete interior direction for a 3,200 sq ft Bandra apartment — furniture selection, bespoke commissions, and material specification across seven rooms.",
    narrative: [
      "The client came to us with a newly constructed shell and a simple brief: make it feel like it had always been there. No technology on show. No finishes that would date. Furniture that their children might inherit.",
      "We spent three months in conversation before a single piece was specified. The resulting interior draws on the warm neutrals of Indian stone, the weight of solid teak, and the softness of hand-loomed linen.",
      "The living room is anchored by a custom Atelier sofa in undyed Belgian linen, paired with a travertine-top coffee table sourced from Foshan. The dining room holds a ten-seat walnut table — the piece the client asked for first.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80",
        alt: "Living room from entrance",
      },
      {
        src: "https://images.unsplash.com/photo-1600210491892-03d54078a1a6?auto=format&fit=crop&w=1400&q=80",
        alt: "Dining room overview",
      },
      {
        src: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1400&q=80",
        alt: "Bedroom wardrobe detail",
      },
      {
        src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
        alt: "Study nook",
      },
    ],
    featured: true,
  },
  {
    title: "The Orchid Villa",
    slug: "orchid-villa",
    type: "interior",
    typeLabel: "Full Interior",
    location: "Pune",
    completionYear: 2024,
    heroImage: {
      src: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=2000&q=80",
      alt: "Open-plan villa living in warm evening light",
    },
    summary:
      "End-to-end interior direction for a 5,000 sq ft villa — architecture liaison, furniture design, material sourcing, and installation management.",
    narrative: [
      "The Orchid Villa sits on a hillside in Koregaon Park with views across a canopy of mature trees. The client's instruction was to frame the view, not compete with it.",
      "We worked with the architect to specify glass volumes, stone floors, and a palette drawn entirely from the landscape: sage, ochre, raw concrete, bleached timber. Every furniture piece was either custom-built or sourced specifically for the space.",
      "The outdoor terrace — four hundred square feet of travertine — was furnished with teak seating and natural rope daybeds that age gracefully through the monsoon.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1600607687939-ce8a6d8a6eb2?auto=format&fit=crop&w=1400&q=80",
        alt: "Villa exterior terrace",
      },
      {
        src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
        alt: "Main living area",
      },
      {
        src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80",
        alt: "Guest bedroom",
      },
    ],
    featured: true,
  },
  {
    title: "Versova Creative Studios",
    slug: "versova-studios",
    type: "installation",
    typeLabel: "Furniture Installation",
    location: "Mumbai",
    completionYear: 2023,
    heroImage: {
      src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=80",
      alt: "Creative studio with warm furniture and industrial elements",
    },
    summary:
      "Furniture selection and installation for a Versova creative agency — work that needed to feel considered without feeling corporate.",
    narrative: [
      "The brief asked for furniture that would signal to visiting clients that this was a studio with taste. Not a showroom, not an office — somewhere that felt like someone had thought about it.",
      "We sourced a mix of custom and archive pieces: a long oak refectory table for the main meeting room, low Japanese-influenced seating in the lounge, and a wall of built-in shelving in black-stained oak for the library.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80",
        alt: "Meeting room with oak table",
      },
      {
        src: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1400&q=80",
        alt: "Lounge seating area",
      },
      {
        src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=80",
        alt: "Library wall detail",
      },
    ],
    featured: false,
  },
  {
    title: "Alibag Weekend House",
    slug: "alibag-weekend-house",
    type: "residential",
    typeLabel: "Residential",
    location: "Alibag",
    completionYear: 2024,
    heroImage: {
      src: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=2000&q=80",
      alt: "Coastal weekend house with natural materials and open spaces",
    },
    summary:
      "A weekend retreat in Alibag — furniture and material selection designed to withstand sea air and seasonal disuse while looking more beautiful with time.",
    narrative: [
      "Weekend houses are a different design problem. They need to function with minimal maintenance, age gracefully through humidity and rain, and feel immediately inhabitable when the family arrives on a Friday evening.",
      "We selected teak and cane furniture throughout, with upholstery in outdoor-grade linens that breathe in the coastal climate. The kitchen and dining used reclaimed stone surfaces. Every piece was chosen to require nothing — to simply exist and improve.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80",
        alt: "Living room with cane furniture",
      },
      {
        src: "https://images.unsplash.com/photo-1416331108676-a22ccb276e35?auto=format&fit=crop&w=1400&q=80",
        alt: "Outdoor terrace",
      },
    ],
    featured: false,
  },
  {
    title: "Ahmedabad Collector's Home",
    slug: "ahmedabad-collectors-home",
    type: "sourcing",
    typeLabel: "Sourcing Project",
    location: "Ahmedabad",
    completionYear: 2022,
    heroImage: {
      src: "https://images.unsplash.com/photo-1581973465612-89d17064be5e?auto=format&fit=crop&w=2000&q=80",
      alt: "Art collector's home with carefully curated furniture and space",
    },
    summary:
      "A sourcing and specification project for an art collector's primary residence — furniture that would hold space with, not compete against, a significant private art collection.",
    narrative: [
      "Art collectors understand restraint. They already know that a room is ruined by too much — the furniture must recede, serve, and frame.",
      "We sourced pieces from Foshan, Jaipur, and two ateliers in Rajasthan. The brief demanded low-profile forms in natural materials: stone, travertine, bleached teak, undyed leather. Nothing that would fight the work on the walls.",
    ],
    images: [
      {
        src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80",
        alt: "Gallery living room",
      },
      {
        src: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1400&q=80",
        alt: "Dining room with art",
      },
    ],
    featured: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
