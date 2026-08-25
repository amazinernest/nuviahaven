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
    <footer className="relative bg-forest text-paper">
      <div className="horizon" aria-hidden />
      <div className="container-x relative z-10">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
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
              {organization.socials.map((social) =>
                social.href ? (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/25 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-forest"
                  >
                    {socialIcons.twitter}
                  </a>
                ) : null
              )}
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
              <li>
                <FooterLink href="/gallery">Gallery</FooterLink>
              </li>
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
          <p>Designed with care in {organization.location}</p>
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