"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useReveal } from "@/lib/gsap/useReveal";
import type { HomeContent } from "@/lib/content/home";

export function ConsultationCta({
  data,
}: {
  data: HomeContent["consultationCta"];
}) {
  const ref = useReveal<HTMLDivElement>({ y: 40, stagger: 0.16 });

  return (
    <section className="py-[calc(var(--spacing-section)*1.15)] bg-[var(--color-obsidian)] text-[var(--color-ivory)]">
      <Container size="narrow" className="text-center">
        <div ref={ref}>
          <div data-reveal className="flex items-center justify-center gap-4">
            <span className="block h-[1px] w-10 bg-[var(--color-gold)]/80" />
            <p className="label-eyebrow !text-[var(--color-gold)] !tracking-[0.28em]">
              {data.eyebrow}
            </p>
            <span className="block h-[1px] w-10 bg-[var(--color-gold)]/80" />
          </div>
          <h2
            data-reveal
            className="font-display mt-12 text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.05] tracking-[-0.018em]"
          >
            {data.headline}
          </h2>
          <p
            data-reveal
            className="mt-12 max-w-xl mx-auto text-[1.0625rem] md:text-[1.125rem] leading-[1.75] text-[var(--color-ivory)]/75"
          >
            {data.sub}
          </p>

          <div
            data-reveal
            className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12"
          >
            <Link
              href={data.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 text-[0.7rem] tracking-[0.24em] uppercase font-medium border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-colors duration-700"
            >
              Speak via WhatsApp
            </Link>
            <Link
              href={data.consultationHref}
              className="group inline-flex items-center gap-4 text-[0.7rem] tracking-[0.22em] uppercase text-[var(--color-ivory)]/80 hover:text-[var(--color-ivory)] transition-colors duration-500"
            >
              Book a Consultation
              <span className="inline-block h-[1px] w-8 bg-[var(--color-ivory)]/40 transition-all duration-700 group-hover:w-14 group-hover:bg-[var(--color-gold)]" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
