import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/nav";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-obsidian)] text-[var(--color-ivory)]">
      <Container size="wide" className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="grid gap-14 md:gap-16 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Kayra Living — Home" className="block">
              <Image
                src="/branding/Ai kayra name.svg"
                alt="Kayra Living"
                width={500}
                height={220}
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="mt-8 max-w-[34ch] text-[0.95rem] leading-[1.75] text-[var(--color-ivory)]/55">
              A luxury furniture and interior design studio based in Bhopal,
              India. Spaces, objects, and sourcing — considered for the long
              view.
            </p>
          </div>

          <FooterColumn title="Studio" links={navLinks.slice(0, 3)} />
          <FooterColumn title="More" links={navLinks.slice(3)} />

          <div>
            <p className="label-eyebrow !text-[var(--color-gold)]">Contact</p>
            <ul className="mt-7 space-y-3 text-[0.95rem] leading-[1.6] text-[var(--color-ivory)]/75">
              <li>
                <a
                  href="mailto:hello@kayraliving.com"
                  className="hover:text-[var(--color-ivory)] transition-colors duration-500"
                >
                  hello@kayraliving.com
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/919111239992"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-ivory)] transition-colors duration-500"
                >
                  +91 91112 39992
                </a>
              </li>
              <li className="text-[var(--color-ivory)]/45 text-[0.875rem]">
                Bhopal · By appointment
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 md:mt-24 flex flex-col gap-4 border-t border-[var(--color-ivory)]/10 pt-10 text-[0.75rem] tracking-[0.02em] text-[var(--color-ivory)]/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} Kayra Living Pvt. Ltd. All rights reserved.</p>
          <p className="tracking-[0.24em] uppercase text-[var(--color-ivory)]/40">
            Bhopal · India
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="label-eyebrow !text-[var(--color-gold)]">{title}</p>
      <ul className="mt-7 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="link-luxe text-[0.95rem] text-[var(--color-ivory)]/75 hover:text-[var(--color-ivory)] transition-colors duration-500"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
