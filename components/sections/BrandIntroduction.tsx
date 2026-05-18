"use client";

import { Container } from "@/components/ui/Container";
import { useReveal } from "@/lib/gsap/useReveal";
import type { HomeContent } from "@/lib/content/home";

export function BrandIntroduction({
  data,
}: {
  data: HomeContent["introduction"];
}) {
  const ref = useReveal<HTMLDivElement>({ y: 40, stagger: 0.18 });

  return (
    <section className="py-[var(--spacing-section)]">
      <Container size="wide">
        <div
          ref={ref}
          className="grid gap-16 lg:grid-cols-[4fr_7fr] lg:gap-32"
        >
          <div data-reveal className="lg:pt-2">
            <div className="flex items-center gap-4">
              <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
              <p className="label-eyebrow">{data.eyebrow}</p>
            </div>
            <h2 className="font-display mt-10 text-[clamp(2rem,4vw,3.75rem)] leading-[1.06] tracking-[-0.012em]">
              {data.headline}
            </h2>
          </div>

          <div className="space-y-10">
            {data.paragraphs.map((p, i) => (
              <p
                key={i}
                data-reveal
                className="text-[1.0625rem] md:text-[1.125rem] leading-[1.75] text-[var(--color-stone)] max-w-[58ch]"
              >
                {p}
              </p>
            ))}

            <p
              data-reveal
              className="pt-8 max-w-[58ch] font-display italic text-[1.375rem] md:text-[1.625rem] leading-[1.4] text-[var(--color-charcoal)] tracking-[-0.005em]"
            >
              {data.statement}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
