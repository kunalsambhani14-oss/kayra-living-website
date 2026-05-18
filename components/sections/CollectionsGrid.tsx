"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  collections,
  COLLECTION_CATEGORIES,
  type CollectionCategory,
} from "@/lib/content/collections";

export function CollectionsGrid() {
  const [active, setActive] = useState<CollectionCategory | "all">("all");

  const filtered =
    active === "all" ? collections : collections.filter((c) => c.category === active);

  return (
    <div>
      {/* Category filter */}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-16 md:mb-20">
        {COLLECTION_CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => setActive(cat.value)}
            className={cn(
              "text-[0.65rem] tracking-[0.26em] uppercase transition-colors duration-500 pb-[3px]",
              active === cat.value
                ? "text-[var(--color-gold)] border-b border-[var(--color-gold)]"
                : "text-[var(--color-stone)] hover:text-[var(--color-charcoal)]"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14 md:gap-y-20">
        {filtered.map((collection, i) => (
          <Link
            key={collection.slug}
            href={`/collections/${collection.slug}`}
            className="group block"
            style={{ "--i": i } as React.CSSProperties}
          >
            <div className="relative overflow-hidden aspect-[3/4]">
              <Image
                src={collection.heroImage.src}
                alt={collection.heroImage.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
              />
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-[var(--color-obsidian)]/0 transition-colors duration-700 group-hover:bg-[var(--color-obsidian)]/10" />
            </div>

            <div className="mt-6 flex items-start justify-between gap-4">
              <div>
                <p className="label-eyebrow mb-2">{collection.categoryLabel}</p>
                <h3 className="font-display text-[1.375rem] leading-[1.2] tracking-[-0.01em] text-[var(--color-charcoal)] transition-colors duration-500 group-hover:text-[var(--color-stone)]">
                  {collection.title}
                </h3>
              </div>
              {/* Arrow */}
              <span className="mt-1 flex-shrink-0 w-8 h-[1px] bg-[var(--color-charcoal)]/25 transition-all duration-700 group-hover:w-12 group-hover:bg-[var(--color-gold)] self-center" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
