import { Container } from "@/components/ui/Container";

export function PagePlaceholder({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="min-h-[80vh] flex items-center pt-40 pb-24">
      <Container size="narrow" className="text-center">
        <p className="label-eyebrow">{eyebrow}</p>
        <h1 className="font-display mt-6 text-[clamp(2.5rem,6vw,5rem)] leading-[1.05]">
          {title}
        </h1>
        <p className="mt-10 text-base text-[var(--color-stone)] leading-relaxed">
          {description}
        </p>
      </Container>
    </section>
  );
}
