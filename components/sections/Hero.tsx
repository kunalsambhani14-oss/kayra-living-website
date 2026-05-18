"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { HomeContent } from "@/lib/content/home";

export function Hero({ data }: { data: HomeContent["hero"] }) {
  const root = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const indexRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(imageRef.current, {
        scale: 1.12,
        opacity: 0,
        duration: 1.8,
        ease: "power2.out",
      })
        .from(
          eyebrowRef.current,
          { y: 18, opacity: 0, duration: 1 },
          "-=1.2"
        )
        .from(
          headlineRef.current?.querySelectorAll("[data-line]") ?? [],
          { y: 60, opacity: 0, duration: 1.2, stagger: 0.14 },
          "-=0.8"
        )
        .from(
          subRef.current,
          { y: 18, opacity: 0, duration: 1 },
          "-=0.8"
        )
        .from(
          ctaRef.current?.children ?? [],
          { y: 14, opacity: 0, duration: 0.9, stagger: 0.12 },
          "-=0.6"
        )
        .from(
          indexRef.current,
          { opacity: 0, duration: 1 },
          "-=0.4"
        );

      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      const inner = imageRef.current?.querySelector("[data-ken]");
      if (inner) {
        gsap.to(inner, {
          scale: 1.08,
          duration: 22,
          ease: "none",
          yoyo: true,
          repeat: -1,
        });
      }
    }, root);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative min-h-[100svh] overflow-hidden bg-[var(--color-obsidian)]"
    >
      {/* Image — full bleed on mobile, right-anchored on desktop */}
      <div
        ref={imageRef}
        className="absolute inset-0 lg:left-[34%]"
      >
        <div data-ken className="absolute inset-0 will-change-transform">
          <Image
            src={data.imageSrc}
            alt={data.imageAlt}
            fill
            priority
            quality={95}
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover object-[62%_center] [filter:brightness(0.6)_contrast(1.02)_saturate(1.1)]"
          />
        </div>

        {/* Warm amber tint — cinematic colour grade */}
        <div
          aria-hidden="true"
          className="absolute inset-0 mix-blend-multiply pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(46,28,14,0.5) 0%, rgba(24,16,9,0.3) 45%, rgba(10,7,4,0.7) 100%)",
          }}
        />

        {/* Soft warm key-light — concentrates a glow on the focal point */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none mix-blend-screen"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 62% 48%, rgba(201,169,110,0.16) 0%, rgba(201,169,110,0.06) 35%, transparent 70%)",
          }}
        />

        {/* Edge vignette — deep shadows around the frame */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 62% 50%, transparent 30%, rgba(6,4,2,0.6) 95%)",
          }}
        />

        {/* Top cinematic shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/40 via-transparent to-transparent"
        />

        {/* Left bleed gradient — softens the image edge into the dark text panel on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, var(--color-obsidian) 0%, rgba(10,10,10,0.78) 14%, rgba(10,10,10,0.3) 32%, transparent 52%)",
          }}
        />

        {/* Mobile cinematic overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden bg-gradient-to-b from-black/55 via-black/30 to-black/80"
        />
        {/* Subtle bottom shadow on desktop image side */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"
        />
      </div>

      {/* Content — left panel */}
      <div className="relative mx-auto flex w-full max-w-[1680px] min-h-[100svh] px-6 md:px-10 lg:px-16">
        <div className="relative flex flex-col justify-end w-full lg:w-[48%] pb-28 pt-48 md:pt-52 lg:pb-36 lg:pt-52">
          <div ref={eyebrowRef} className="flex items-center gap-4">
            <span className="block h-[1px] w-12 bg-[var(--color-gold)]" />
            <p className="label-eyebrow !text-[var(--color-gold)] !tracking-[0.3em]">
              {data.eyebrow}
            </p>
          </div>

          <h1
            ref={headlineRef}
            className="font-display mt-11 text-[clamp(2.75rem,7vw,6.5rem)] leading-[1.02] tracking-[-0.018em] text-[var(--color-ivory)]"
          >
            <span data-line className="block">
              {data.headline}
            </span>
            <span
              data-line
              className="block italic text-[var(--color-gold-soft)]"
            >
              {data.headlineItalic}
            </span>
          </h1>

          <p
            ref={subRef}
            className="mt-14 max-w-[40ch] text-[0.95rem] md:text-[1rem] leading-[1.85] italic text-[var(--color-ivory)]/72 font-light"
          >
            {data.sub}
          </p>

          <div
            ref={ctaRef}
            className="mt-16 flex flex-wrap items-center gap-x-10 gap-y-5"
          >
            <ButtonLink
              href={data.primaryCta.href}
              variant="primary"
              className="bg-[var(--color-ivory)] !text-[var(--color-charcoal)] hover:bg-[var(--color-gold)] hover:!text-[var(--color-obsidian)]"
            >
              {data.primaryCta.label}
            </ButtonLink>
            <Link
              href={data.secondaryCta.href}
              className="group inline-flex items-center gap-4 text-[0.7rem] tracking-[0.22em] uppercase text-[var(--color-ivory)]/85 hover:text-[var(--color-ivory)] transition-colors duration-500"
            >
              {data.secondaryCta.label}
              <span className="inline-block h-[1px] w-8 bg-[var(--color-ivory)]/40 transition-all duration-700 group-hover:w-14 group-hover:bg-[var(--color-gold)]" />
            </Link>
          </div>
        </div>
      </div>

      {/* Editorial index marker — bottom-left */}
      <div
        ref={indexRef}
        className="absolute bottom-8 md:bottom-10 left-6 md:left-10 lg:left-16 flex items-center gap-3 text-[var(--color-ivory)]/55 tabular-nums"
      >
        <span className="font-display text-[0.875rem] tracking-[0.04em]">01</span>
        <span className="block h-[1px] w-8 bg-[var(--color-ivory)]/25" />
        <span className="font-display text-[0.875rem] tracking-[0.04em] text-[var(--color-ivory)]/30">
          01
        </span>
      </div>
    </section>
  );
}
