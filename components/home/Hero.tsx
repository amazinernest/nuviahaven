import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import { IconPin, IconGlobe, IconLeaf } from "@/components/icons";
import { organization } from "@/lib/organization";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest text-paper">
      <div className="horizon" aria-hidden />
      <div className="noise-dark absolute inset-0" aria-hidden />
      <span
        className="animate-float absolute left-[4%] top-[14%] h-36 w-36 rounded-full opacity-45 blur-2xl"
        style={{ background: "radial-gradient(circle, #e4a335 0%, transparent 70%)" }}
        aria-hidden
      />
      <span
        className="animate-float absolute right-[8%] top-[10%] h-16 w-16 rounded-full opacity-40 blur-xl"
        style={{ background: "radial-gradient(circle, #6f8f76 0%, transparent 70%)", animationDelay: "2s" }}
        aria-hidden
      />

      <div className="container-x relative z-10 flex flex-col gap-14 py-28 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-32">
        <div>
          <Reveal>
            <span className="eyebrow on-dark">
              Nuvia Haven Charity Foundation &middot; {organization.location}
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 text-balance font-display text-4xl leading-[1.06] sm:text-5xl lg:text-[3.9rem]">
              Care, protection, and opportunity for vulnerable children and{" "}
              <em className="italic text-gold-soft">older people.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-paper/80">
              Nuvia Haven is a Nigerian charity foundation that shelters
              street-connected children, cares for older people, and provides
              healthcare, education, and basic necessities with dignity and
              hope.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap gap-4">
              <CTAButton href="/contact" variant="primary" size="lg">
                Support Our Mission
              </CTAButton>
              <CTAButton href="/our-work" variant="light" size="lg">
                Learn About Our Work
              </CTAButton>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-paper/15 pt-7">
              <li className="flex items-center gap-2.5 font-mono text-xs text-paper/70">
                <IconPin className="h-4 w-4 text-gold" /> Ibadan, Nigeria
              </li>
              <li className="flex items-center gap-2.5 font-mono text-xs text-paper/70">
                <IconGlobe className="h-4 w-4 text-gold" /> Aligned with SDG 3 &amp; 4
              </li>
              <li className="flex items-center gap-2.5 font-mono text-xs text-paper/70">
                <IconLeaf className="h-4 w-4 text-gold" /> 5 Core service pillars
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.25} className="mx-auto w-full max-w-[440px] lg:max-w-none">
          <div className="relative">
            {/* Background top-left inset image (Team photo) */}
            <div className="absolute -left-8 -top-8 z-0 h-[50%] w-[45%] -rotate-6 overflow-hidden rounded-2xl border-4 border-forest shadow-card">
              <Image
                src="/images/organization/haven-team-building.jpg"
                alt="Nuvia Haven official team members in branded shirts"
                fill
                sizes="(max-width: 1024px) 40vw, 22vw"
                className="object-cover"
              />
            </div>
            {/* Main featured image (Youth outreach under bridge) */}
            <div className="relative z-10 rotate-[1.2deg] overflow-hidden rounded-3xl border border-paper/20 shadow-soft">
              <div className="aspect-[4/4.4]">
                <Image
                  src="/images/organization/youth-community-bridge.jpg"
                  alt="Nuvia Haven outreach team conducting community support for street-connected children"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest/80 via-forest/30 to-transparent" aria-hidden />
            </div>
            {/* Bottom-right floating image card (Elderly care) */}
            <div className="absolute -bottom-6 -right-6 z-20 h-[45%] w-[48%] rotate-3 overflow-hidden rounded-2xl border-4 border-paper shadow-card">
              <Image
                src="/images/organization/elderly-care-gathering.jpg"
                alt="Elderly care gathering outdoors in Ibadan"
                fill
                sizes="(max-width: 1024px) 45vw, 20vw"
                className="object-cover"
              />
            </div>
            {/* Floating stat overlay badge */}
            <div className="absolute bottom-[8%] left-[-4%] z-30 max-w-[210px] rounded-2xl border border-paper-line bg-paper/95 p-4 shadow-card backdrop-blur">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-wider text-clay">Active Field Work</span>
              </div>
              <span className="mt-1 block font-display text-lg font-semibold text-ink">
                Direct Community Reach
              </span>
              <span className="block text-xs leading-tight text-ink-soft mt-0.5">
                Protecting vulnerable youth &amp; supporting elderly elders
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-paper/60 transition-colors hover:text-gold lg:flex"
      >
        Scroll
        <span className="relative h-10 w-6 rounded-full border-2 border-paper/30">
          <span className="absolute left-1/2 top-2 h-2 w-1 -translate-x-1/2 animate-bounce rounded-full bg-gold" />
        </span>
      </a>
    </section>
  );
}