"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { useReveal } from "@/lib/gsap/useReveal";
import { cn } from "@/lib/utils";
import type { HomeContent } from "@/lib/content/home";

export function InspirationMosaic({
  data,
}: {
  data: HomeContent["inspiration"];
}) {
  const ref = useReveal<HTMLDivElement>({ y: 32, stagger: 0.1 });

  return (
    <section className="py-[var(--spacing-section)]">
      <Container size="wide">
        <div className="mb-20 max-w-2xl">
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

        {/* Desktop: editorial 12-col grid. Mobile: stacked aspect rhythm. */}
        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 md:gap-6"
        >
          {data.images.map((img, i) => {
            const desktopSpan = mosaicSpan(i, data.images.length);
            const aspect = mosaicAspect(i);
            return (
              <figure
                key={i}
                data-reveal
                className={cn(
                  "relative overflow-hidden bg-[var(--color-linen)] group",
                  aspect,
                  desktopSpan
                )}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover saturate-[0.92] transition-all duration-[1600ms] ease-out group-hover:saturate-100 group-hover:scale-[1.035]"
                />
              </figure>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

// 12-col positions for 4 images: 7/5 split top, 5/7 split bottom
function mosaicSpan(i: number, total: number): string {
  if (total !== 4) return "lg:col-span-6";
  const map = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
  return map[i] ?? "lg:col-span-6";
}

// Vary aspect ratios for editorial rhythm on mobile + desktop
function mosaicAspect(i: number): string {
  const map = ["aspect-[4/5]", "aspect-[5/4]", "aspect-[4/5]", "aspect-[5/4]"];
  return map[i % 4];
}
