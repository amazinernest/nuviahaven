import Link from "next/link";
import Reveal from "@/components/Reveal";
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
    <section className="section-y relative overflow-hidden bg-forest text-paper">
      <div className="horizon" aria-hidden />
      <div className="container-x relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow on-dark">Support Nuvia Haven</span>
          <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl lg:text-[2.8rem]">
            Together, we can create safer, more dignified futures.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-paper/80">
            Every donation, partnership, and hour of volunteering becomes care
            for a child or an older person in Ibadan. Reach out to us and we
            will guide you through what is possible.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ways.map((way, i) => {
            const Icon = way.icon;
            return (
              <Reveal key={way.title} delay={i * 0.12}>
                <Link
                  href={way.href}
                  className="group flex h-full flex-col rounded-3xl border border-paper/15 bg-paper/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-gold/60"
                >
                  <span className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-forest">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="font-display text-xl">{way.title}</h3>
                  <p className="mt-3 flex-1 text-[0.97rem] leading-relaxed text-paper/75">
                    {way.body}
                  </p>
                  <span className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-gold-soft group-hover:text-gold">
                    Reach out &rarr;
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="font-mono text-sm text-paper/70">
            Prefer to talk? Write to{" "}
            <a
              href={`mailto:${organization.email}`}
              className="text-gold-soft underline-offset-4 hover:underline"
            >
              {organization.email}
            </a>{" "}
            or call{" "}
            <a
              href={`tel:${organization.phoneRaw}`}
              className="text-gold-soft underline-offset-4 hover:underline"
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