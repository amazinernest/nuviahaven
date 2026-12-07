import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import { IconPin, IconGlobe, IconLeaf } from "@/components/icons";
import { organization } from "@/lib/organization";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest text-cream">
      <div className="noise-dark absolute inset-0" aria-hidden />

      <div className="container-x relative z-10 flex flex-col gap-14 pt-32 pb-20 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:pt-36 lg:pb-24">
        <div>
          <Reveal>
            <span className="eyebrow on-dark">
              {organization.name} &middot; {organization.location}
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 text-balance font-display text-[2.75rem] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-cream sm:text-[3.75rem] lg:text-[4.65rem]">
              Care, protection, and opportunity for vulnerable children and{" "}
              <em className="font-serif font-normal italic lowercase text-lime">
                older people.
              </em>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/85 sm:text-xl">
              Nuvia Haven is a Nigerian charity foundation that shelters
              street-connected children, cares for older people, and provides
              healthcare, education, and basic necessities with dignity and
              hope.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap gap-4">
              <CTAButton href="/contact" variant="lime" size="lg" withArrow>
                Support Our Mission
              </CTAButton>
              <CTAButton href="/our-work" variant="light" size="lg">
                Learn About Our Work
              </CTAButton>
            </div>
          </Reveal>

          <Reveal delay={0.32}>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-cream/15 pt-7">
              <li className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-cream/75">
                <IconPin className="h-4 w-4 text-lime" /> {organization.location}
              </li>
              <li className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-cream/75">
                <IconGlobe className="h-4 w-4 text-lime" /> Aligned with SDG 3 &amp; 4
              </li>
              <li className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-cream/75">
                <IconLeaf className="h-4 w-4 text-lime" /> 5 Core service pillars
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="relative pt-6 pb-8 sm:px-4">
            {/* Top-left secondary frame: Team photo */}
            <div className="relative z-20 mb-[-3.5rem] ml-0 w-[52%] overflow-hidden rounded-2xl border-4 border-forest bg-forest-deep shadow-soft sm:-ml-4">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/organization/haven-team-building.jpg"
                  alt="Nuvia Haven official team members in branded shirts"
                  fill
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Primary editorial frame: Youth outreach */}
            <div className="relative z-10 ml-auto w-[88%] overflow-hidden rounded-3xl border border-cream/20 bg-forest-deep shadow-soft">
              <div className="relative aspect-[4/4.2]">
                <Image
                  src="/images/organization/youth-community-bridge.jpg"
                  alt="Nuvia Haven outreach team conducting community support for street-connected children"
                  fill
                  priority
                  sizes="(max-width: 1024px) 85vw, 38vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-deep/85 via-forest-deep/30 to-transparent"
                  aria-hidden
                />
              </div>
            </div>

            {/* Bottom-left overlapping frame: Elderly care */}
            <div className="relative z-30 -mt-20 mr-auto w-[56%] overflow-hidden rounded-2xl border-4 border-forest bg-forest-deep shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/organization/elderly-care-gathering.jpg"
                  alt="Elderly care gathering outdoors in Ibadan"
                  fill
                  sizes="(max-width: 1024px) 48vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="bg-forest-deep px-3.5 py-2.5 text-xs">
                <span className="font-mono text-[0.65rem] uppercase tracking-widest text-lime">
                  Ibadan Outreach
                </span>
                <p className="mt-0.5 font-semibold text-cream">
                  Children &amp; Older People Care
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
