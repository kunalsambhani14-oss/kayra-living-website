import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { projects, projectsPageContent } from "@/lib/content/projects";

export const metadata = {
  title: "Projects",
  description:
    "A portfolio of residential interiors, furniture installations, and sourcing commissions by Kayra Living.",
};

export default function ProjectsPage() {
  const { eyebrow, headline, intro } = projectsPageContent;

  return (
    <>
      {/* Page header */}
      <section className="pt-[calc(var(--spacing-section)*1.6)] pb-[var(--spacing-section)] border-b border-[var(--color-charcoal)]/8">
        <Container>
          <div className="flex items-center gap-4 mb-10">
            <span className="block h-[1px] w-10 bg-[var(--color-stone)]/50" />
            <p className="label-eyebrow">{eyebrow}</p>
          </div>
          <div className="grid lg:grid-cols-[1fr_auto] lg:items-end gap-10 lg:gap-20">
            <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.05] tracking-[-0.02em] whitespace-pre-line">
              {headline}
            </h1>
            <p className="max-w-[38ch] text-[1.0625rem] leading-[1.75] text-[var(--color-stone)] lg:pb-2">
              {intro}
            </p>
          </div>
        </Container>
      </section>

      {/* Projects list — editorial, alternating */}
      <section className="py-[var(--spacing-section)]">
        <Container size="wide">
          <div className="divide-y divide-[var(--color-charcoal)]/8">
            {projects.map((project, i) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-8 md:gap-16 py-14 md:py-16 items-center"
              >
                {/* Image — alternates side on desktop */}
                <div
                  className={`relative overflow-hidden aspect-[3/2] ${
                    i % 2 !== 0 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={project.heroImage.src}
                    alt={project.heroImage.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>

                {/* Text */}
                <div className={i % 2 !== 0 ? "md:order-1" : ""}>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-7">
                    <p className="label-eyebrow">{project.typeLabel}</p>
                    <span className="h-[1px] w-5 bg-[var(--color-stone)]/40" />
                    <p className="label-eyebrow">{project.location}</p>
                    <span className="h-[1px] w-5 bg-[var(--color-stone)]/40" />
                    <p className="label-eyebrow">{project.completionYear}</p>
                  </div>
                  <h2 className="font-display text-[clamp(1.75rem,3.5vw,3rem)] leading-[1.1] tracking-[-0.015em] text-[var(--color-charcoal)] mb-6 transition-colors duration-500 group-hover:text-[var(--color-stone)]">
                    {project.title}
                  </h2>
                  <p className="text-[1rem] leading-[1.75] text-[var(--color-stone)] max-w-[48ch]">
                    {project.summary}
                  </p>
                  <div className="mt-10 flex items-center gap-4 text-[0.68rem] tracking-[0.22em] uppercase text-[var(--color-charcoal)]/50 group-hover:text-[var(--color-charcoal)] transition-colors duration-500">
                    View Project
                    <span className="inline-block h-[1px] w-8 bg-current transition-all duration-700 group-hover:w-14 group-hover:bg-[var(--color-gold)]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
