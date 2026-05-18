"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, hasDarkHero } from "@/lib/nav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Over any dark hero (home + all hero-image pages) and unscrolled → light text on transparent.
  const onDark = hasDarkHero(pathname) && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-[padding] duration-700 ease-out",
          scrolled ? "py-2 md:py-3" : "py-3 md:py-5"
        )}
      >
        {/* Top vignette — subtle gradient that lifts nav legibility over dark heroes */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-44 -z-10 transition-opacity duration-700 ease-out bg-gradient-to-b from-black/55 via-black/25 to-transparent",
            onDark ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Solid scrolled panel — fades in independently of padding */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 bg-[var(--color-ivory)]/92 backdrop-blur-md border-b border-[var(--color-charcoal)]/8 transition-opacity duration-700 ease-out",
            scrolled ? "opacity-100" : "opacity-0"
          )}
        />

        <div className="relative mx-auto flex w-full max-w-[1680px] items-center justify-between px-6 md:px-10 lg:px-16">
          <Link href="/" aria-label="Kayra Living — Home" className="block">
            <Image
              src="/branding/Ai kayra name.svg"
              alt="Kayra Living"
              width={500}
              height={220}
              priority
              className={cn(
                "w-auto transition-[filter,height] duration-700 ease-out",
                scrolled ? "h-16 md:h-20" : "h-[72px] md:h-24",
                onDark ? "brightness-0 invert" : "brightness-0"
              )}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-11 xl:gap-14">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "link-luxe text-[0.7rem] tracking-[0.26em] uppercase font-medium transition-colors duration-700 ease-out",
                    active
                      ? "text-[var(--color-gold)]"
                      : onDark
                      ? "text-[var(--color-ivory)] hover:text-[var(--color-gold-soft)] [text-shadow:0_1px_20px_rgba(0,0,0,0.55)]"
                      : "text-[var(--color-charcoal)]/85 hover:text-[var(--color-charcoal)]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden relative h-10 w-10 flex items-center justify-center -mr-2"
          >
            <span
              className={cn(
                "absolute left-1/2 -translate-x-1/2 h-[1px] w-7 transition-all duration-500 ease-out",
                open
                  ? "rotate-45 top-1/2 -translate-y-1/2 bg-[var(--color-charcoal)]"
                  : "top-[15px] " +
                      (onDark
                        ? "bg-[var(--color-ivory)]/90"
                        : "bg-[var(--color-charcoal)]")
              )}
            />
            <span
              className={cn(
                "absolute left-1/2 -translate-x-1/2 h-[1px] w-7 transition-all duration-500 ease-out",
                open
                  ? "-rotate-45 top-1/2 -translate-y-1/2 bg-[var(--color-charcoal)]"
                  : "top-[24px] " +
                      (onDark
                        ? "bg-[var(--color-ivory)]/90"
                        : "bg-[var(--color-charcoal)]")
              )}
            />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-700 ease-out",
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        )}
      >
        <div className="absolute inset-0 bg-[var(--color-ivory)]" />
        <nav className="relative flex h-full flex-col items-start justify-center gap-8 px-10">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "font-display text-[2.25rem] leading-[1.1] text-[var(--color-charcoal)] transition-all duration-700 ease-out",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              )}
              style={{ transitionDelay: `${120 + i * 70}ms` }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
