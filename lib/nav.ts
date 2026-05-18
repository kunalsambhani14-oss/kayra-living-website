export const navLinks = [
  { label: "Collections", href: "/collections" },
  { label: "Interior Design", href: "/interior-design" },
  { label: "China Sourcing", href: "/china-sourcing" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Routes whose top-of-page is a dark image hero.
// The navbar treats these as transparent/light-text until the user scrolls.
export function hasDarkHero(pathname: string): boolean {
  if (pathname === "/") return true;
  if (pathname === "/interior-design") return true;
  if (pathname === "/china-sourcing") return true;
  if (pathname === "/about") return true;
  // Collection and Project detail pages (not the listing pages)
  if (/^\/collections\/[^/]+$/.test(pathname)) return true;
  if (/^\/projects\/[^/]+$/.test(pathname)) return true;
  return false;
}
