import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import { IconPin, IconGlobe, IconLeaf } from "@/components/icons";
import { organization } from "@/lib/organization";

export default function Hero() {
  return (
    <section className="relative flex min-h-[92svh] items-center justify-center overflow-hidden bg-forest text-cream">
      {/* Subtle faded geometric & atmospheric background shapes */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="noise-dark absolute inset-0 opacity-75" />

        {/* Soft ambient radial glows */}
        <div
          className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #b3f426 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-32 -right-24 h-[480px] w-[480px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #e4572c 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, #2b6149 0%, transparent 70%)",
          }}
        />

        {/* Faded concentric architectural rings */}
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream/[0.06] sm:h-[720px] sm:w-[720px]" />
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-lime/[0.08] sm:h-[500px] sm:w-[500px]" />

        {/* Faded tilted geometric frames */}
        <div className="absolute -left-16 bottom-12 h-56 w-56 rotate-12 rounded-3xl border border-cream/[0.05] bg-cream/[0.02]" />
        <div className="absolute -right-12 top-24 h-64 w-64 -rotate-12 rounded-3xl border border-lime/[0.06] bg-lime/[0.015]" />
      </div>

      <div className="container-x relative z-10 mx-auto max-w-4xl pt-32 pb-20 text-center lg:pt-40 lg:pb-24">
        <Reveal>
          <span className="eyebrow on-dark justify-center">
            {organization.name} &middot; {organization.location}
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="mt-7 text-balance font-display text-[2.8rem] font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-cream sm:text-[4rem] lg:text-[5rem]">
            Care, protection, and opportunity for vulnerable children and{" "}
            <em className="font-serif font-normal italic lowercase text-lime">
              older people.
            </em>
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-cream/85 sm:text-xl">
            Nuvia Haven is a Nigerian charity foundation that shelters
            street-connected children, cares for older people, and provides
            healthcare, education, and basic necessities with dignity and hope.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <CTAButton href="/contact" variant="lime" size="lg" withArrow>
              Support Our Mission
            </CTAButton>
            <CTAButton href="/our-work" variant="light" size="lg">
              Learn About Our Work
            </CTAButton>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <ul className="mx-auto mt-14 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-cream/15 pt-7">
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
    </section>
  );
}
