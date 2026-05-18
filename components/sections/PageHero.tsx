"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/Container";
import { gsap, ScrollTrigger } from "@/lib/gsap";

type Props = {
  eyebrow: string;
  headline: string;
  headlineItalic?: string;
  sub?: string;
  image: { src: string; alt: string };
};

export function PageHero({ eyebrow, headline, headlineItalic, sub, image }: Props) {
  const root = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      const items = root.current!.querySelectorAll<HTMLElement>("[data-reveal]");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(imageRef.current, {
        scale: 1.1,
        opacity: 0,
        duration: 1.6,
        ease: "power2.out",
      }).from(
        items,
        { y: 32, opacity: 0, duration: 1.1, stagger: 0.14 },
        "-=1"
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
    }, root);
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative min-h-[78vh] md:min-h-[82vh] flex items-end overflow-hidden bg-[var(--color-obsidian)]"
    >
      <div ref={imageRef} className="absolute inset-0 -z-10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/15 to-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
      </div>

      <Container size="wide" className="relative pb-20 pt-40 md:pb-28 md:pt-44">
        <div data-reveal className="flex items-center gap-4">
          <span className="block h-[1px] w-10 bg-[var(--color-gold)]" />
          <p className="label-eyebrow !text-[var(--color-gold)] !tracking-[0.28em]">
            {eyebrow}
          </p>
        </div>

        <h1
          data-reveal
          className="font-display mt-9 text-[clamp(2.5rem,6.5vw,6rem)] leading-[1.04] tracking-[-0.018em] text-[var(--color-ivory)] max-w-5xl"
        >
          {headline}
          {headlineItalic && (
            <>
              {" "}
              <span className="italic text-[var(--color-gold-soft)]">
                {headlineItalic}
              </span>
            </>
          )}
        </h1>

        {sub && (
          <p
            data-reveal
            className="mt-10 max-w-[44ch] text-[1rem] md:text-[1.0625rem] leading-[1.7] text-[var(--color-ivory)]/80"
          >
            {sub}
          </p>
        )}
      </Container>
    </section>
  );
}
