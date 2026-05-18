import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { aboutContent } from "@/lib/content/about";

export const metadata = {
  title: "About",
  description:
    "Kayra Living — a furniture and interior design studio for those who design to last.",
};

export default function AboutPage() {
  const c = aboutContent;

  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        headline={c.hero.headline}
        headlineItalic={c.hero.headlineItalic}
        sub={c.hero.sub}
        image={c.hero.image}
      />

      {/* Philosophy */}
      <section className="py-[var(--spacing-section)]">
        <Container size="narrow">
          <div className="flex items-center justify-center gap-4">
            <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
            <p className="label-eyebrow">{c.philosophy.eyebrow}</p>
            <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
          </div>
          <h2 className="font-display mt-14 text-center text-[clamp(2rem,4.25vw,3.5rem)] leading-[1.25] tracking-[-0.008em] italic text-[var(--color-charcoal)] max-w-3xl mx-auto">
            <span className="text-[var(--color-gold)]/80">“</span>
            {c.philosophy.statement}
            <span className="text-[var(--color-gold)]/80">”</span>
          </h2>
          <div className="mt-16 space-y-7 max-w-[58ch] mx-auto">
            {c.philosophy.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-[1.0625rem] md:text-[1.125rem] leading-[1.8] text-[var(--color-stone)]"
              >
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* Craftsmanship */}
      <section className="py-[var(--spacing-section)] bg-[var(--color-linen)]/50">
        <Container size="wide">
          <div className="grid items-center gap-14 lg:grid-cols-[5fr_6fr] lg:gap-28">
            <figure className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={c.craftsmanship.image.src}
                alt={c.craftsmanship.image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
            <div>
              <div className="flex items-center gap-4">
                <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
                <p className="label-eyebrow">{c.craftsmanship.eyebrow}</p>
              </div>
              <h2 className="font-display mt-10 text-[clamp(2rem,4.25vw,3.5rem)] leading-[1.06] tracking-[-0.012em]">
                {c.craftsmanship.headline}
              </h2>
              <div className="mt-10 space-y-7 max-w-[52ch]">
                {c.craftsmanship.body.map((p, i) => (
                  <p
                    key={i}
                    className="text-[1.0625rem] md:text-[1.125rem] leading-[1.75] text-[var(--color-stone)]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Founders */}
      <section className="py-[var(--spacing-section)]">
        <Container size="wide">
          <div className="grid items-start gap-14 lg:grid-cols-[5fr_6fr] lg:gap-28">
            <figure className="relative aspect-[4/5] overflow-hidden order-2 lg:order-1">
              <Image
                src={c.founders.image.src}
                alt={c.founders.image.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </figure>
            <div className="order-1 lg:order-2 lg:pt-4">
              <div className="flex items-center gap-4">
                <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
                <p className="label-eyebrow">{c.founders.eyebrow}</p>
              </div>
              <h2 className="font-display mt-10 text-[clamp(2rem,4.25vw,3.5rem)] leading-[1.06] tracking-[-0.012em]">
                {c.founders.headline}
              </h2>
              <div className="mt-12 space-y-7 max-w-[58ch]">
                {c.founders.body.map((p, i) => (
                  <p
                    key={i}
                    className="text-[1.0625rem] md:text-[1.1875rem] leading-[1.8] text-[var(--color-charcoal)] font-light"
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-14 flex flex-wrap gap-x-14 gap-y-6 border-t border-[var(--color-charcoal)]/10 pt-10">
                {c.founders.signatures.map((s) => (
                  <div key={s.name}>
                    <p className="font-display text-[1.375rem] leading-[1.2] tracking-[-0.005em] text-[var(--color-charcoal)]">
                      {s.name}
                    </p>
                    <p className="mt-2 label-eyebrow !tracking-[0.22em]">
                      {s.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-[calc(var(--spacing-section)*1.1)] bg-[var(--color-obsidian)] text-[var(--color-ivory)]">
        <Container size="narrow" className="text-center">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08] tracking-[-0.015em]">
            Begin a conversation.
          </h2>
          <p className="mt-10 max-w-xl mx-auto text-[1.0625rem] leading-[1.75] text-[var(--color-ivory)]/75">
            We take a small number of new commissions each quarter. Speak with the
            studio.
          </p>
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
            <Link
              href="https://wa.me/919111239992?text=Hello%20Kayra%20Living"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-[0.7rem] tracking-[0.24em] uppercase font-medium border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-colors duration-700"
            >
              Speak via WhatsApp
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-4 text-[0.7rem] tracking-[0.22em] uppercase text-[var(--color-ivory)]/80 hover:text-[var(--color-ivory)] transition-colors duration-500"
            >
              Book a Consultation
              <span className="inline-block h-[1px] w-8 bg-[var(--color-ivory)]/40 transition-all duration-700 group-hover:w-14 group-hover:bg-[var(--color-gold)]" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
