export type AboutContent = {
  hero: {
    eyebrow: string;
    headline: string;
    headlineItalic?: string;
    sub: string;
    image: { src: string; alt: string };
  };
  philosophy: {
    eyebrow: string;
    statement: string;
    paragraphs: string[];
  };
  craftsmanship: {
    eyebrow: string;
    headline: string;
    body: string[];
    image: { src: string; alt: string };
  };
  founders: {
    eyebrow: string;
    headline: string;
    body: string[];
    signatures: Array<{ name: string; title: string }>;
    image: { src: string; alt: string };
  };
};

export const aboutContent: AboutContent = {
  hero: {
    eyebrow: "The Studio",
    headline: "Built around",
    headlineItalic: "the long view.",
    sub: "Kayra Living is a furniture and interior design studio based in Bhopal, working with a small number of private and architectural clients each year.",
    image: {
      src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=80",
      alt: "Considered living room with linen sofa and natural materials",
    },
  },
  philosophy: {
    eyebrow: "Philosophy",
    statement:
      "Form that lasts. Material that softens with time. Space that breathes.",
    paragraphs: [
      "We design and curate for residences that should feel inevitable rather than decorated. The work is restrained, often quiet, and built to outlast the visual conventions of a given year.",
      "Our clients return for continuity, not trend. A bedroom commissioned in 2018 is calmer now than the day it was finished, and that is the point.",
    ],
  },
  craftsmanship: {
    eyebrow: "Craftsmanship",
    headline: "Made by hand, overseen at every stage.",
    body: [
      "Every piece that leaves the studio is produced in small batches by ateliers who specialise in their material. Upholsterers who do only upholstery. Joiners who do only joinery. Finishers who have spent decades on the same set of techniques.",
      "We are in the workshops weekly, sometimes daily. Prototypes are reviewed in person. Finishes are signed off against samples seen under natural light, in the room they will eventually live in.",
    ],
    image: {
      src: "https://images.unsplash.com/photo-1611117775350-ac3950990985?auto=format&fit=crop&w=1600&q=80",
      alt: "Craftsman's hands working a walnut joint",
    },
  },
  founders: {
    eyebrow: "The Founders",
    headline: "A studio, kept small by design.",
    body: [
      "Kayra Living was founded by Kunal Sambhani and Avinash Sambhani — brothers who share a long-held conviction that the homes worth living in are the ones whose detail was decided slowly.",
      "The studio works from Bhopal and remains intentionally small. Every commission is led personally. Every workshop relationship was built in person, often over years, and is held in the studio's name — not delegated.",
      "We turn down briefs that ask us to move faster than the work allows. The result is a practice that grows quietly, on its own terms.",
    ],
    signatures: [
      { name: "Kunal Sambhani", title: "Co-Founder" },
      { name: "Avinash Sambhani", title: "Co-Founder" },
    ],
    image: {
      src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
      alt: "Studio interior with timber, light, and considered objects",
    },
  },
};
