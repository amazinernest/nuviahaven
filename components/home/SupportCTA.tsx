import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import { IconHeartHand, IconHands, IconGlobe } from "@/components/icons";
import { organization } from "@/lib/organization";

const ways = [
  {
    title: "Donate",
    body: "Your gift funds shelter, meals, healthcare, and education for the people we serve.",
    href: "/contact",
    icon: IconHeartHand,
  },
  {
    title: "Partner With Us",
    body: "We work with individuals, businesses, NGOs, and government agencies to widen our reach.",
    href: "/contact",
    icon: IconGlobe,
  },
  {
    title: "Volunteer",
    body: "Lend your time and skills — in outreach, care, tutoring, or behind the scenes.",
    href: "/contact",
    icon: IconHands,
  },
];

export default function SupportCTA() {
  return (
    <section className="section-y relative overflow-hidden bg-orange text-cream">
      <SectionBackdrop variant="orange" />
      <div className="container-x relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-deep/15 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cream">
            Support Nuvia Haven
          </span>
          <h2 className="mt-5 text-balance font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl lg:text-6xl">
            Together, we can create safer, more dignified futures.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/90">
            Every donation, partnership, and hour of volunteering becomes care
            for a child or an older person in Ibadan. Reach out to us and we
            will guide you through what is possible.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ways.map((way, i) => {
            const Icon = way.icon;
            return (
              <Reveal key={way.title} delay={i * 0.1}>
                <Link
                  href={way.href}
                  className="group flex h-full flex-col rounded-3xl bg-forest-deep p-8 text-cream transition-all duration-500 hover:-translate-y-1.5 hover:shadow-soft"
                >
                  <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-lime text-forest-deep transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-2xl uppercase text-cream">
                    {way.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[0.97rem] leading-relaxed text-cream/80">
                    {way.body}
                  </p>
                  <span className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-lime">
                    Reach out &rarr;
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="font-mono text-sm text-cream/90">
            Prefer to talk? Write to{" "}
            <a
              href={`mailto:${organization.email}`}
              className="font-semibold underline underline-offset-4 hover:text-forest-deep"
            >
              {organization.email}
            </a>{" "}
            or call{" "}
            <a
              href={`tel:${organization.phoneRaw}`}
              className="font-semibold underline underline-offset-4 hover:text-forest-deep"
            >
              {organization.phone}
            </a>{" "}
            during office hours.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
