"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { useReveal } from "@/lib/gsap/useReveal";
import type { HomeContent } from "@/lib/content/home";

export function Craftsmanship({
  data,
}: {
  data: HomeContent["craftsmanship"];
}) {
  const ref = useReveal<HTMLDivElement>({ y: 40, stagger: 0.14 });

  return (
    <section className="py-[var(--spacing-section)] bg-[var(--color-linen)]/60">
      <Container size="wide">
        <div
          ref={ref}
          className="grid items-center gap-14 lg:grid-cols-[6fr_5fr] lg:gap-28"
        >
          <figure
            data-reveal
            className="relative aspect-[4/5] overflow-hidden order-2 lg:order-1"
          >
            <Image
              src={data.imageSrc}
              alt={data.imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </figure>

          <div className="order-1 lg:order-2">
            <div data-reveal className="flex items-center gap-4">
              <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
              <p className="label-eyebrow">{data.eyebrow}</p>
            </div>
            <h2
              data-reveal
              className="font-display mt-10 text-[clamp(2rem,4.25vw,3.5rem)] leading-[1.06] tracking-[-0.012em]"
            >
              {data.headline}
            </h2>
            <p
              data-reveal
              className="mt-10 text-[1.0625rem] md:text-[1.125rem] leading-[1.75] text-[var(--color-stone)] max-w-[52ch]"
            >
              {data.body}
            </p>

            <dl
              data-reveal
              className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-y-9 gap-x-12 border-t border-[var(--color-charcoal)]/10 pt-12"
            >
              {data.bullets.map((b, i) => (
                <div
                  key={b}
                  className="flex items-baseline gap-6 text-[var(--color-charcoal)]"
                >
                  <span className="font-display text-[1.25rem] text-[var(--color-gold)] tabular-nums tracking-[0.04em] leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[0.975rem] leading-[1.45] tracking-[0.005em]">
                    {b}
                  </span>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
