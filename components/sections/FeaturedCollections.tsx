"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useReveal } from "@/lib/gsap/useReveal";
import type { HomeContent } from "@/lib/content/home";

export function FeaturedCollections({
  data,
}: {
  data: HomeContent["featuredCollections"];
}) {
  const ref = useReveal<HTMLDivElement>({ y: 40, stagger: 0.14 });

  return (
    <section className="py-[var(--spacing-section)] bg-[var(--color-linen)]/40">
      <Container size="wide">
        <div className="mb-24 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div data-reveal className="flex items-center gap-4">
              <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
              <p className="label-eyebrow">{data.eyebrow}</p>
            </div>
            <h2
              data-reveal
              className="font-display mt-10 text-[clamp(2rem,4.25vw,4rem)] leading-[1.06] tracking-[-0.012em]"
            >
              {data.headline}
            </h2>
          </div>
          <p
            data-reveal
            className="text-[0.95rem] text-[var(--color-stone)] max-w-xs md:text-right"
          >
            {data.sub}
          </p>
        </div>

        <div
          ref={ref}
          className="grid gap-x-8 gap-y-20 sm:grid-cols-2 lg:grid-cols-4"
        >
          {data.items.map((item, i) => (
            <Link
              key={item.title}
              href={item.href}
              data-reveal
              className="group block"
              style={{
                marginTop:
                  i % 2 === 1 ? "clamp(2.5rem, 5vw, 5rem)" : undefined,
              }}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-linen)]">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.035]"
                />
              </div>
              <div className="mt-7 flex items-baseline justify-between gap-4 border-t border-[var(--color-charcoal)]/12 pt-5 transition-colors duration-700 group-hover:border-[var(--color-gold)]">
                <h3 className="font-display text-[1.5rem] md:text-[1.625rem] leading-tight tracking-[-0.008em]">
                  {item.title}
                </h3>
                <span className="label-eyebrow shrink-0 !tracking-[0.24em]">
                  {item.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
