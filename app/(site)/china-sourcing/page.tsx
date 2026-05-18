import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { chinaSourcingContent } from "@/lib/content/china-sourcing";

export const metadata = {
  title: "China Sourcing",
  description:
    "Private sourcing trips into the workshops and manufacturing centres of Foshan and Guangzhou. For architects and premium clients.",
};

export default function ChinaSourcingPage() {
  const c = chinaSourcingContent;

  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        headline={c.hero.headline}
        headlineItalic={c.hero.headlineItalic}
        sub={c.hero.sub}
        image={c.hero.image}
      />

      {/* Story blocks */}
      {c.storyBlocks.map((block, i) => (
        <section
          key={i}
          className={`py-[var(--spacing-section)] ${
            i % 2 === 1 ? "bg-[var(--color-linen)]/50" : ""
          }`}
        >
          <Container size="wide">
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
              <figure
                className={`relative aspect-[4/5] overflow-hidden ${
                  block.layout === "image-left" ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <Image
                  src={block.image.src}
                  alt={block.image.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </figure>
              <div
                className={
                  block.layout === "image-left" ? "lg:order-2" : "lg:order-1"
                }
              >
                <div className="flex items-center gap-4">
                  <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
                  <p className="label-eyebrow">{block.eyebrow}</p>
                </div>
                <h2 className="font-display mt-10 text-[clamp(2rem,4.25vw,3.75rem)] leading-[1.06] tracking-[-0.012em]">
                  {block.headline}
                </h2>
                <div className="mt-10 space-y-7 max-w-[52ch]">
                  {block.body.map((p, idx) => (
                    <p
                      key={idx}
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
      ))}

      {/* Trip features */}
      <section className="py-[var(--spacing-section)]">
        <Container size="wide">
          <div className="mb-20 max-w-3xl">
            <div className="flex items-center gap-4">
              <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
              <p className="label-eyebrow">{c.tripFeatures.eyebrow}</p>
            </div>
            <h2 className="font-display mt-10 text-[clamp(2rem,4.25vw,4rem)] leading-[1.06] tracking-[-0.012em]">
              {c.tripFeatures.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 border-t border-[var(--color-charcoal)]/10 pt-16">
            {c.tripFeatures.items.map((item, i) => (
              <div key={item.title}>
                <p className="font-display text-[1.25rem] text-[var(--color-gold)] tabular-nums tracking-[0.04em] leading-none mb-6">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display text-[1.5rem] leading-[1.2] tracking-[-0.01em] text-[var(--color-charcoal)] mb-4">
                  {item.title}
                </h3>
                <p className="text-[0.975rem] leading-[1.7] text-[var(--color-stone)] max-w-[38ch]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Gallery */}
      <section className="pb-[var(--spacing-section)]">
        <Container size="wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {c.gallery.map((img, i) => (
              <figure
                key={i}
                className="relative aspect-[4/5] overflow-hidden bg-[var(--color-linen)] group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover saturate-[0.92] transition-all duration-[1600ms] ease-out group-hover:saturate-100 group-hover:scale-[1.035]"
                />
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Trust */}
      <section className="py-[var(--spacing-section)] bg-[var(--color-linen)]/50">
        <Container size="narrow" className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
            <p className="label-eyebrow">{c.trust.eyebrow}</p>
            <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
          </div>
          <h2 className="font-display mt-10 text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08] tracking-[-0.012em]">
            {c.trust.headline}
          </h2>
          <div className="mt-12 space-y-7 max-w-[58ch] mx-auto">
            {c.trust.body.map((p, i) => (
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

      {/* CTA */}
      <section className="py-[calc(var(--spacing-section)*1.15)] bg-[var(--color-obsidian)] text-[var(--color-ivory)]">
        <Container size="narrow" className="text-center">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08] tracking-[-0.015em]">
            {c.cta.headline}
          </h2>
          <p className="mt-10 max-w-xl mx-auto text-[1.0625rem] leading-[1.75] text-[var(--color-ivory)]/75">
            {c.cta.body}
          </p>
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
            <Link
              href={c.cta.applyHref}
              className="inline-flex items-center justify-center px-8 py-4 text-[0.7rem] tracking-[0.24em] uppercase font-medium border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-colors duration-700"
            >
              Apply for a Trip
            </Link>
            <Link
              href={c.cta.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 text-[0.7rem] tracking-[0.22em] uppercase text-[var(--color-ivory)]/80 hover:text-[var(--color-ivory)] transition-colors duration-500"
            >
              Speak via WhatsApp
              <span className="inline-block h-[1px] w-8 bg-[var(--color-ivory)]/40 transition-all duration-700 group-hover:w-14 group-hover:bg-[var(--color-gold)]" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
