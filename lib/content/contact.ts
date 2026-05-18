export type ContactChannel = {
  eyebrow: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export type ContactContent = {
  hero: {
    eyebrow: string;
    headline: string;
    headlineItalic?: string;
    sub: string;
  };
  channels: ContactChannel[];
  formIntro: {
    eyebrow: string;
    headline: string;
    sub: string;
  };
  studio: {
    label: string;
    address: string[];
    hoursLabel: string;
    hours: string;
  };
};

export const contactContent: ContactContent = {
  hero: {
    eyebrow: "Contact",
    headline: "Begin a conversation,",
    headlineItalic: "before a commission.",
    sub: "We work with a small number of clients each year. Speak with the studio over WhatsApp, write to us, or share the outline of a project below.",
  },
  channels: [
    {
      eyebrow: "WhatsApp",
      label: "Speak to the studio",
      value: "+91 91112 39992",
      href: "https://wa.me/919111239992?text=Hello%20Kayra%20Living",
      external: true,
    },
    {
      eyebrow: "Email",
      label: "Write to the studio",
      value: "hello@kayraliving.com",
      href: "mailto:hello@kayraliving.com",
    },
    {
      eyebrow: "Studio",
      label: "By appointment",
      value: "Bhopal, India",
      href: "#studio",
    },
  ],
  formIntro: {
    eyebrow: "An Inquiry",
    headline: "Tell us about the project.",
    sub: "The studio reads every inquiry and will respond within a few working days. Confidentiality is assumed.",
  },
  studio: {
    label: "Studio",
    address: ["Kayra Living Pvt. Ltd.", "Bhopal, Madhya Pradesh", "India"],
    hoursLabel: "By appointment",
    hours: "Monday — Saturday",
  },
};
