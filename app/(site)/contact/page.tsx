import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { contactContent } from "@/lib/content/contact";

export const metadata = {
  title: "Contact",
  description:
    "Begin a conversation with Kayra Living — by WhatsApp, email, or a written inquiry. Bhopal, India.",
};

export default function ContactPage() {
  const c = contactContent;

  return (
    <>
      {/* Page header */}
      <section className="pt-[calc(var(--spacing-section)*1.6)] pb-[var(--spacing-section)] border-b border-[var(--color-charcoal)]/8">
        <Container>
          <div className="flex items-center gap-4 mb-10">
            <span className="block h-[1px] w-10 bg-[var(--color-stone)]/50" />
            <p className="label-eyebrow">{c.hero.eyebrow}</p>
          </div>
          <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.05] tracking-[-0.02em] max-w-[18ch]">
            {c.hero.headline}{" "}
            <span className="italic text-[var(--color-stone)]">
              {c.hero.headlineItalic}
            </span>
          </h1>
          <p className="mt-12 max-w-[52ch] text-[1.0625rem] md:text-[1.125rem] leading-[1.75] text-[var(--color-stone)]">
            {c.hero.sub}
          </p>
        </Container>
      </section>

      {/* Direct channels */}
      <section className="py-[var(--spacing-section)]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-12 border-t border-[var(--color-charcoal)]/10 pt-16">
            {c.channels.map((channel) => {
              const isExternal = channel.external;
              const isAnchor = channel.href.startsWith("#");
              return (
                <div key={channel.eyebrow}>
                  <p className="label-eyebrow !text-[var(--color-gold)] mb-5">
                    {channel.eyebrow}
                  </p>
                  <p className="font-display text-[1.625rem] leading-[1.2] tracking-[-0.01em] text-[var(--color-charcoal)] mb-3">
                    {channel.label}
                  </p>
                  {isAnchor ? (
                    <p className="text-[0.95rem] tracking-[0.04em] text-[var(--color-stone)]">
                      {channel.value}
                    </p>
                  ) : (
                    <Link
                      href={channel.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="link-luxe text-[0.95rem] tracking-[0.04em] text-[var(--color-charcoal)]"
                    >
                      {channel.value}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Form */}
      <section className="pb-[var(--spacing-section)] bg-[var(--color-linen)]/50 py-[var(--spacing-section)]">
        <Container size="narrow">
          <div className="mb-16 md:mb-20">
            <div className="flex items-center gap-4 mb-8">
              <span className="block h-[1px] w-10 bg-[var(--color-stone)]/50" />
              <p className="label-eyebrow">{c.formIntro.eyebrow}</p>
            </div>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] tracking-[-0.015em] max-w-[22ch]">
              {c.formIntro.headline}
            </h2>
            <p className="mt-8 max-w-[52ch] text-[1rem] md:text-[1.0625rem] leading-[1.75] text-[var(--color-stone)]">
              {c.formIntro.sub}
            </p>
          </div>

          <InquiryForm />
        </Container>
      </section>

      {/* Studio block */}
      <section id="studio" className="py-[var(--spacing-section)]">
        <Container>
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-28 border-t border-[var(--color-charcoal)]/10 pt-16">
            <div>
              <p className="label-eyebrow !text-[var(--color-gold)]">
                {c.studio.label}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-10">
              <div>
                <address className="not-italic font-display text-[1.375rem] leading-[1.5] tracking-[-0.005em] text-[var(--color-charcoal)]">
                  {c.studio.address.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <div>
                <p className="label-eyebrow mb-3">{c.studio.hoursLabel}</p>
                <p className="font-display text-[1.375rem] leading-[1.4] tracking-[-0.005em] text-[var(--color-charcoal)]">
                  {c.studio.hours}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
