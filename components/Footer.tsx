import Link from "next/link";
import { navItems } from "@/lib/site";
import { pillars } from "@/lib/pillars";
import { organization } from "@/lib/organization";
import Logo from "@/components/Logo";
import {
  socialIcons,
  IconMail,
  IconPhone,
  IconPin,
  IconClock,
} from "@/components/icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-forest-deep text-cream">
      <div className="container-x relative z-10">
        {/* Zuppo-inspired bold editorial footer statement */}
        <div className="flex flex-col gap-6 border-b border-cream/15 py-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="eyebrow on-dark">
              {organization.name} &middot; {organization.location}
            </span>
            <h2 className="mt-4 font-display text-4xl uppercase tracking-tight text-cream sm:text-5xl lg:text-6xl">
              Caring today, building a{" "}
              <span className="text-lime">better tomorrow.</span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-sm font-bold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime hover:text-forest-deep"
          >
            Support Our Mission &rarr;
          </Link>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <Logo
              variant="dark"
              className="justify-start"
              brandClassName="text-paper text-2xl font-bold tracking-tight"
              imageClassName="h-20 sm:h-24 w-auto shrink-0 drop-shadow-md"
              showText={true}
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/70">
              {organization.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {organization.socials.map((social) => {
                if (!social.href) return null;
                const iconMap: Record<string, React.ReactNode> = {
                  Instagram: socialIcons.instagram,
                  LinkedIn: socialIcons.linkedin,
                  YouTube: socialIcons.youtube,
                  Facebook: socialIcons.facebook,
                  "X (Twitter)": socialIcons.twitter,
                };
                const icon = iconMap[social.label] ?? socialIcons.twitter;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${organization.shortName} on ${social.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-lime hover:bg-lime hover:text-forest-deep"
                  >
                    <span className="h-4 w-4">{icon}</span>
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer">
            <FooterHeading>Navigation</FooterHeading>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <FooterHeading>Core Services</FooterHeading>
            <ul className="space-y-3">
              {pillars.map((pillar) => (
                <li key={pillar.slug}>
                  <FooterLink href="/our-work">{pillar.title}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Contact &amp; Hours</FooterHeading>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <IconPin className="mt-0.5 h-5 w-5 flex-none text-gold" />
                <span className="text-sm text-paper/80">
                  {organization.location}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <IconMail className="mt-0.5 h-5 w-5 flex-none text-gold" />
                <a
                  href={`mailto:${organization.email}`}
                  className="text-sm text-paper/80 font-medium underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  {organization.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconPhone className="mt-0.5 h-5 w-5 flex-none text-gold" />
                <a
                  href={`tel:${organization.phoneRaw}`}
                  className="text-sm text-paper/80 font-medium transition-colors hover:text-gold"
                >
                  {organization.phone}
                </a>
              </li>
            </ul>
            <div className="mt-6 rounded-2xl border border-paper/15 p-5">
              <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-gold-soft">
                <IconClock className="h-4 w-4" /> Contact Hours
              </p>
              <ul className="space-y-2">
                {organization.openingHours.map((row) => (
                  <li
                    key={row.days}
                    className="flex items-baseline justify-between gap-4 text-sm"
                  >
                    <span className="font-semibold text-paper">{row.days}</span>
                    <span className="text-paper/70">{row.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-paper/10 py-6 text-xs text-paper/55 sm:flex-row">
          <p>
            Copyright &copy; {year} {organization.name}. All rights reserved.
          </p>
          <p>
            Designed and developed by{" "}
            <a
              href="https://www.e65web.com.ng/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-lime underline-offset-4 transition-colors hover:underline"
            >
              e65web
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h5 className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-gold-soft">
      {children}
    </h5>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-sm text-paper/75 transition-colors hover:text-gold"
    >
      {children}
    </Link>
  );
}