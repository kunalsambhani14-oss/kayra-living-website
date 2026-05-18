import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { interiorDesignContent } from "@/lib/content/interior-design";
import { getProjectBySlug } from "@/lib/content/projects";

export const metadata = {
  title: "Interior Design",
  description:
    "Full interior direction for residences, second homes, and considered commercial spaces by Kayra Living.",
};

export default function InteriorDesignPage() {
  const c = interiorDesignContent;
  const featured = c.featuredProjects.slugs
    .map((s) => getProjectBySlug(s))
    .filter((p): p is NonNullable<ReturnType<typeof getProjectBySlug>> =>
      Boolean(p)
    );

  return (
    <>
      <PageHero
        eyebrow={c.hero.eyebrow}
        headline={c.hero.headline}
        headlineItalic={c.hero.headlineItalic}
        sub={c.hero.sub}
        image={c.hero.image}
      />

      {/* Approach */}
      <section className="py-[var(--spacing-section)]">
        <Container size="wide">
          <div className="grid gap-16 lg:grid-cols-[4fr_7fr] lg:gap-32">
            <div className="lg:pt-2">
              <div className="flex items-center gap-4">
                <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
                <p className="label-eyebrow">{c.approach.eyebrow}</p>
              </div>
              <h2 className="font-display mt-10 text-[clamp(2rem,4vw,3.75rem)] leading-[1.06] tracking-[-0.012em]">
                {c.approach.headline}
              </h2>
            </div>
            <div className="space-y-9">
              {c.approach.body.map((p, i) => (
                <p
                  key={i}
                  className="text-[1.0625rem] md:text-[1.125rem] leading-[1.75] text-[var(--color-stone)] max-w-[58ch]"
                >
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Steps */}
          <div className="mt-24 md:mt-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-16 border-t border-[var(--color-charcoal)]/10 pt-16">
            {c.approach.steps.map((step, i) => (
              <div key={step.title}>
                <p className="font-display text-[1.375rem] text-[var(--color-gold)] tabular-nums tracking-[0.04em] leading-none mb-7">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display text-[1.625rem] leading-[1.15] tracking-[-0.01em] text-[var(--color-charcoal)] mb-5">
                  {step.title}
                </h3>
                <p className="text-[0.975rem] leading-[1.7] text-[var(--color-stone)] max-w-[36ch]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Moodboard */}
      <section className="py-[var(--spacing-section)] bg-[var(--color-linen)]/50">
        <Container size="wide">
          <div className="mb-20 max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
              <p className="label-eyebrow">{c.moodboard.eyebrow}</p>
            </div>
            <h2 className="font-display mt-10 text-[clamp(2rem,4.25vw,4rem)] leading-[1.06] tracking-[-0.012em]">
              {c.moodboard.headline}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
            {c.moodboard.images.map((img, i) => (
              <figure
                key={i}
                className={`relative overflow-hidden bg-[var(--color-linen)] group ${
                  i % 5 === 0 || i % 5 === 3 ? "aspect-[4/5]" : "aspect-[5/4]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 50vw"
                  className="object-cover saturate-[0.92] transition-all duration-[1600ms] ease-out group-hover:saturate-100 group-hover:scale-[1.035]"
                />
              </figure>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured projects */}
      {featured.length > 0 && (
        <section className="py-[var(--spacing-section)]">
          <Container size="wide">
            <div className="mb-20 max-w-2xl">
              <div className="flex items-center gap-4">
                <span className="block h-[1px] w-10 bg-[var(--color-stone)]/60" />
                <p className="label-eyebrow">{c.featuredProjects.eyebrow}</p>
              </div>
              <h2 className="font-display mt-10 text-[clamp(2rem,4.25vw,4rem)] leading-[1.06] tracking-[-0.012em]">
                {c.featuredProjects.headline}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-12">
              {featured.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  <div className="relative overflow-hidden aspect-[3/4]">
                    <Image
                      src={project.heroImage.src}
                      alt={project.heroImage.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="mt-6">
                    <p className="label-eyebrow mb-2">
                      {project.location} · {project.completionYear}
                    </p>
                    <h3 className="font-display text-[1.375rem] leading-[1.2] tracking-[-0.01em] text-[var(--color-charcoal)] transition-colors duration-500 group-hover:text-[var(--color-stone)]">
                      {project.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-16 flex justify-center">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-4 text-[0.68rem] tracking-[0.24em] uppercase text-[var(--color-stone)] hover:text-[var(--color-charcoal)] transition-colors duration-500"
              >
                View All Projects
                <span className="inline-block h-[1px] w-10 bg-[var(--color-stone)]/50 transition-all duration-700 group-hover:w-16 group-hover:bg-[var(--color-gold)]" />
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className="py-[calc(var(--spacing-section)*1.1)] bg-[var(--color-obsidian)] text-[var(--color-ivory)]">
        <Container size="narrow" className="text-center">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08] tracking-[-0.015em]">
            {c.cta.headline}
          </h2>
          <p className="mt-10 max-w-xl mx-auto text-[1.0625rem] leading-[1.75] text-[var(--color-ivory)]/75">
            {c.cta.body}
          </p>
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
            <Link
              href={c.cta.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-[0.7rem] tracking-[0.24em] uppercase font-medium border border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-obsidian)] transition-colors duration-700"
            >
              Speak via WhatsApp
            </Link>
            <Link
              href={c.cta.consultationHref}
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
