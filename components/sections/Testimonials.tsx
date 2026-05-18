"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/lib/content/home";

export function Testimonials({
  data,
}: {
  data: HomeContent["testimonials"];
}) {
  const root = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      const items = root.current!.querySelectorAll<HTMLElement>("[data-reveal]");
      gsap.from(items, {
        y: 30,
        opacity: 0,
        duration: 1.1,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 78%" },
      });
    }, root);
    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    const slides = trackRef.current.querySelectorAll<HTMLElement>("[data-slide]");
    slides.forEach((slide, i) => {
      gsap.to(slide, {
        opacity: i === active ? 1 : 0,
        y: i === active ? 0 : 12,
        duration: 1.1,
        ease: "power3.out",
      });
    });
  }, [active]);

  return (
    <section ref={root} className="py-[var(--spacing-section)]">
      <Container size="narrow">
        <div data-reveal className="flex items-center justify-center gap-4">
          <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
          <p className="label-eyebrow">{data.eyebrow}</p>
          <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
        </div>

        <h2
          data-reveal
          className="mt-12 text-center font-display text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.3] tracking-[-0.005em] text-[var(--color-stone)] max-w-2xl mx-auto"
        >
          {data.headline}
        </h2>

        <div
          data-reveal
          ref={trackRef}
          className="relative mt-20 min-h-[20rem] md:min-h-[18rem]"
        >
          {data.items.map((t, i) => (
            <div
              key={i}
              data-slide
              className={cn(
                "absolute inset-0 flex flex-col items-center text-center px-4",
                i === active ? "pointer-events-auto" : "pointer-events-none"
              )}
              style={{ opacity: i === active ? 1 : 0 }}
            >
              <blockquote className="font-display italic text-[1.625rem] md:text-[2.125rem] leading-[1.35] tracking-[-0.008em] text-[var(--color-charcoal)] max-w-3xl">
                <span className="text-[var(--color-gold)]/80">“</span>
                {t.quote}
                <span className="text-[var(--color-gold)]/80">”</span>
              </blockquote>
              <div className="mt-12 flex items-center gap-4">
                <span className="block h-[1px] w-8 bg-[var(--color-gold)]/70" />
                <div className="text-left">
                  <p className="text-[0.95rem] font-medium text-[var(--color-charcoal)]">
                    {t.name}
                  </p>
                  <p className="mt-1 label-eyebrow !text-[var(--color-stone)] !tracking-[0.2em]">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          data-reveal
          className="mt-14 flex items-center justify-center gap-3"
        >
          {data.items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Testimonial ${i + 1}`}
              onClick={() => setActive(i)}
              className={cn(
                "h-[1px] transition-all duration-700",
                i === active
                  ? "w-12 bg-[var(--color-gold)]"
                  : "w-6 bg-[var(--color-charcoal)]/20 hover:bg-[var(--color-charcoal)]/40"
              )}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
