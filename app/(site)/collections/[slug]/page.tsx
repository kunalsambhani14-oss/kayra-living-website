import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { collections, getCollectionBySlug } from "@/lib/content/collections";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return {};
  return {
    title: collection.title,
    description: collection.description,
  };
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
        <Image
          src={collection.heroImage.src}
          alt={collection.heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-obsidian)]/55 via-transparent to-transparent" />
        <div className="absolute bottom-0 inset-x-0 pb-14 md:pb-20">
          <Container>
            <p className="label-eyebrow !text-[var(--color-gold)] mb-5">
              {collection.categoryLabel}
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.05] tracking-[-0.02em] text-[var(--color-ivory)]">
              {collection.title}
            </h1>
          </Container>
        </div>
      </section>

      {/* Description + story */}
      <section className="py-[var(--spacing-section)]">
        <Container>
          <div className="grid lg:grid-cols-[4fr_5fr] gap-16 lg:gap-28">
            <div>
              <p className="text-[1.125rem] md:text-[1.25rem] leading-[1.75] text-[var(--color-charcoal)] font-light max-w-[48ch]">
                {collection.description}
              </p>
              <div className="mt-14 flex flex-col sm:flex-row gap-6">
                <Link
                  href="https://wa.me/919111239992?text=Hello%20Kayra%20Living%2C%20I%27m%20interested%20in%20the%20collection."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 text-[0.68rem] tracking-[0.24em] uppercase font-medium border border-[var(--color-charcoal)] text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors duration-700"
                >
                  Enquire via WhatsApp
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-4 text-[0.68rem] tracking-[0.22em] uppercase text-[var(--color-stone)] hover:text-[var(--color-charcoal)] transition-colors duration-500"
                >
                  Book a Consultation
                  <span className="inline-block h-[1px] w-8 bg-[var(--color-stone)]/50 transition-all duration-700 group-hover:w-14" />
                </Link>
              </div>
            </div>

            <div className="space-y-7">
              {collection.story.map((para, i) => (
                <p
                  key={i}
                  className="text-[1rem] leading-[1.85] text-[var(--color-stone)]"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Gallery */}
      {collection.images.length > 0 && (
        <section className="pb-[var(--spacing-section)]">
          <Container size="wide">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {collection.images.map((img, i) => (
                <div
                  key={i}
                  className={`relative overflow-hidden ${
                    i === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/5]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Back nav */}
      <section className="pb-[var(--spacing-section)] border-t border-[var(--color-charcoal)]/8 pt-12">
        <Container>
          <Link
            href="/collections"
            className="group inline-flex items-center gap-4 text-[0.68rem] tracking-[0.22em] uppercase text-[var(--color-stone)] hover:text-[var(--color-charcoal)] transition-colors duration-500"
          >
            <span className="inline-block h-[1px] w-8 bg-[var(--color-stone)]/50 transition-all duration-700 group-hover:w-14 group-hover:bg-[var(--color-charcoal)]" />
            All Collections
          </Link>
        </Container>
      </section>
    </>
  );
}
