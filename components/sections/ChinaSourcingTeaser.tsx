"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { HomeContent } from "@/lib/content/home";

export function ChinaSourcingTeaser({
  data,
}: {
  data: HomeContent["chinaTeaser"];
}) {
  const root = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const ctx = gsap.context(() => {
      const items = root.current!.querySelectorAll<HTMLElement>("[data-reveal]");
      gsap.from(items, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root.current,
          start: "top 75%",
        },
      });

      if (imageRef.current) {
        gsap.to(imageRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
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
      className="relative overflow-hidden bg-[var(--color-obsidian)] text-[var(--color-ivory)] py-[calc(var(--spacing-section)*1.25)]"
    >
      <div ref={imageRef} className="absolute inset-0 -z-10 opacity-45">
        <Image
          src={data.imageSrc}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-obsidian)] via-[var(--color-obsidian)]/85 to-[var(--color-obsidian)]/40" />
      </div>

      <Container size="wide" className="relative">
        <div className="max-w-3xl">
          <div data-reveal className="flex items-center gap-4">
            <span className="block h-[1px] w-10 bg-[var(--color-gold)]" />
            <p className="label-eyebrow !text-[var(--color-gold)] !tracking-[0.28em]">
              {data.eyebrow}
            </p>
          </div>
          <h2
            data-reveal
            className="font-display mt-12 text-[clamp(2.25rem,5.5vw,5rem)] leading-[1.04] tracking-[-0.018em]"
          >
            {data.headline}
          </h2>
          <p
            data-reveal
            className="mt-12 text-[1.0625rem] md:text-[1.125rem] leading-[1.75] text-[var(--color-ivory)]/80 max-w-2xl"
          >
            {data.body}
          </p>
          <p
            data-reveal
            className="mt-10 text-[0.7rem] tracking-[0.32em] uppercase text-[var(--color-gold-soft)]/85"
          >
            {data.sub}
          </p>
          <div data-reveal className="mt-16">
            <Link
              href={data.href}
              className="group inline-flex items-center gap-5 text-[0.7rem] tracking-[0.24em] uppercase text-[var(--color-ivory)]/90 hover:text-[var(--color-ivory)] transition-colors duration-500"
            >
              Discover the Experience
              <span className="inline-block h-[1px] w-12 bg-[var(--color-gold)] transition-all duration-700 group-hover:w-20" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
