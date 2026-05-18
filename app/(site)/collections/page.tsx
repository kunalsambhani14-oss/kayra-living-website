import { Container } from "@/components/ui/Container";
import { CollectionsGrid } from "@/components/sections/CollectionsGrid";
import { collectionsPageContent } from "@/lib/content/collections";

export const metadata = {
  title: "Collections",
  description:
    "Browse the Kayra Living furniture collections — sofas, beds, dining pieces, and bespoke commissions.",
};

export default function CollectionsPage() {
  const { eyebrow, headline, intro } = collectionsPageContent;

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

      {/* Collections grid */}
      <section className="py-[var(--spacing-section)]">
        <Container>
          <CollectionsGrid />
        </Container>
      </section>
    </>
  );
}
