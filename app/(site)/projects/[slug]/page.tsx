import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { projects, getProjectBySlug } from "@/lib/content/projects";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative h-[75vh] min-h-[520px] overflow-hidden">
        <Image
          src={project.heroImage.src}
          alt={project.heroImage.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-obsidian)]/60 via-[var(--color-obsidian)]/10 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 pb-14 md:pb-20">
          <Container>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6">
              <p className="label-eyebrow !text-[var(--color-ivory)]/70">
                {project.typeLabel}
              </p>
              <span className="h-[1px] w-5 bg-[var(--color-ivory)]/30" />
              <p className="label-eyebrow !text-[var(--color-ivory)]/70">
                {project.location}
              </p>
              <span className="h-[1px] w-5 bg-[var(--color-ivory)]/30" />
              <p className="label-eyebrow !text-[var(--color-ivory)]/70">
                {project.completionYear}
              </p>
            </div>
            <h1 className="font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.05] tracking-[-0.02em] text-[var(--color-ivory)]">
              {project.title}
            </h1>
          </Container>
        </div>
      </section>

      {/* Summary + narrative */}
      <section className="py-[var(--spacing-section)]">
        <Container>
          <div className="grid lg:grid-cols-[4fr_5fr] gap-16 lg:gap-28">
            <div>
              <p className="text-[1.125rem] md:text-[1.25rem] leading-[1.75] text-[var(--color-charcoal)] font-light">
                {project.summary}
              </p>
              <div className="mt-14 flex flex-col sm:flex-row gap-6">
                <Link
                  href="https://wa.me/919111239992?text=Hello%20Kayra%20Living%2C%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 text-[0.68rem] tracking-[0.24em] uppercase font-medium border border-[var(--color-charcoal)] text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-[var(--color-ivory)] transition-colors duration-700"
                >
                  Start a Conversation
                </Link>
              </div>
            </div>

            <div className="space-y-7">
              {project.narrative.map((para, i) => (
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
      {project.images.length > 0 && (
        <section className="pb-[var(--spacing-section)]">
          <Container size="wide">
            <div
              className={`grid gap-4 md:gap-5 ${
                project.images.length === 2
                  ? "grid-cols-1 sm:grid-cols-2"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-12"
              }`}
            >
              {project.images.map((img, i) => {
                const isFirst = i === 0 && project.images.length >= 3;
                return (
                  <div
                    key={i}
                    className={`relative overflow-hidden ${
                      isFirst
                        ? "lg:col-span-7 aspect-[3/2]"
                        : project.images.length >= 3
                        ? "lg:col-span-5 aspect-[4/5]"
                        : "aspect-[3/2]"
                    }`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes={
                        isFirst
                          ? "(max-width: 1024px) 100vw, 58vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
                      }
                      className="object-cover transition-transform duration-[1200ms] ease-out hover:scale-[1.03]"
                    />
                  </div>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* Back nav */}
      <section className="pb-[var(--spacing-section)] border-t border-[var(--color-charcoal)]/8 pt-12">
        <Container>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-4 text-[0.68rem] tracking-[0.22em] uppercase text-[var(--color-stone)] hover:text-[var(--color-charcoal)] transition-colors duration-500"
          >
            <span className="inline-block h-[1px] w-8 bg-[var(--color-stone)]/50 transition-all duration-700 group-hover:w-14 group-hover:bg-[var(--color-charcoal)]" />
            All Projects
          </Link>
        </Container>
      </section>
    </>
  );
}
