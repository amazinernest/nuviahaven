import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import SectionHeading from "@/components/SectionHeading";
import TeamPhoto from "@/components/TeamPhoto";
import WhoWeServe from "@/components/home/WhoWeServe";
import SupportCTA from "@/components/home/SupportCTA";
import { organization } from "@/lib/organization";
import { pillars } from "@/lib/pillars";
import { team } from "@/lib/team";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who we are, our story, aims, vision and mission, core values, the five pillars we work through, and the team leading Nuvia Haven Charity Foundation.",
};

export default function AboutPage() {
  const leadership = team.slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumb="About Us"
        title="A haven built on compassion, dignity, and hope"
        lede="Nuvia Haven is a Nigerian charity foundation serving vulnerable children and older people — from a belief that every life deserves a fair chance."
      />

      {/* Who We Are */}
      <section className="section-y bg-cream">
        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal variant="fade-left">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-9 overflow-hidden rounded-3xl border border-forest-deep/10 shadow-card">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/organization/haven-team-building.jpg"
                      alt="Nuvia Haven official team standing outside foundation building"
                      fill
                      sizes="(max-width: 1024px) 75vw, 36vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-8 col-start-5 -mt-12 overflow-hidden rounded-3xl border-4 border-cream shadow-soft">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/images/organization/elderly-care-gathering.jpg"
                      alt="Elderly community members receiving care"
                      fill
                      sizes="(max-width: 1024px) 70vw, 32vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal variant="fade-right">
              <SectionHeading
                eyebrow="Who We Are"
                title="A nonprofit that stands with those who need it most"
              />
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {organization.description}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                We work in partnership with families, local communities, and
                allies who share our conviction that no child or older person
                should face life alone.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Aim & SDGs */}
      <section className="section-y bg-cream-deep">
        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal variant="fade-right">
              <SectionHeading
                eyebrow="Our Aim"
                title="What we are here to do"
              />
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {organization.aim}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Our work aligns with the United Nations Sustainable Development
                Goals &mdash; SDG 3 (Good Health and Well-being) and SDG 4
                (Quality Education) &mdash; guiding how we protect health and
                open doors to learning.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {organization.sdgs.map((sdg) => (
                  <div
                    key={sdg.number}
                    className="rounded-2xl border border-forest-deep/12 bg-white p-5"
                  >
                    <span className="inline-block rounded-full bg-forest px-3 py-1 font-mono text-xs font-semibold text-lime">
                      SDG {sdg.number}
                    </span>
                    <h3 className="mt-3 font-display text-xl uppercase text-forest-deep">
                      {sdg.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-soft">{sdg.note}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal variant="fade-left">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-9 overflow-hidden rounded-3xl border border-forest-deep/10 shadow-card">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/organization/youth-community-bridge.jpg"
                      alt="Outreach team supporting street connected children under overpass"
                      fill
                      sizes="(max-width: 1024px) 75vw, 36vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-8 col-start-5 -mt-12 overflow-hidden rounded-3xl border-4 border-cream-deep shadow-soft">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/images/organization/youth-outreach-underpass.jpg"
                      alt="Research assistant outreach session under bridge"
                      fill
                      sizes="(max-width: 1024px) 70vw, 32vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-y relative overflow-hidden bg-forest-deep text-cream">
        <SectionBackdrop variant="deep" />
        <div className="container-x relative z-10">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Our Compass"
              title="Vision and mission, clearly distinct"
              lede="Our vision paints the future we believe in; our mission describes how we work toward it."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-cream/15 bg-forest/70 p-9 lg:p-11">
                <div>
                  <span className="mb-4 block font-mono text-xs uppercase tracking-[0.16em] text-lime">
                    Vision
                  </span>
                  <p className="text-balance font-serif text-2xl italic leading-snug text-cream sm:text-3xl">
                    &ldquo;{organization.vision}&rdquo;
                  </p>
                </div>
                <div className="mt-8 h-1 w-16 rounded-full bg-lime" aria-hidden />
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-cream/15 bg-cream/5 p-9 lg:p-11">
                <div>
                  <span className="mb-4 block font-mono text-xs uppercase tracking-[0.16em] text-orange">
                    Mission
                  </span>
                  <p className="text-lg leading-relaxed text-cream/90">
                    {organization.mission}
                  </p>
                </div>
                <div className="mt-8 h-1 w-16 rounded-full bg-orange" aria-hidden />
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-y bg-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="What We Believe"
              title="Our core values"
              lede="The principles that shape every decision and every act of care."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {organization.coreValues.map((value, i) => (
              <Reveal key={value.title} delay={(i % 3) * 0.08}>
                <article className="h-full rounded-3xl border border-forest-deep/12 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-forest-deep/30 hover:shadow-card">
                  <span className="font-mono text-xs font-semibold text-orange">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-2xl uppercase text-forest-deep">
                    {value.title}
                  </h3>
                  <p className="mt-2.5 text-[0.98rem] leading-relaxed text-ink-soft">
                    {value.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Core Service Pillars */}
      <section className="section-y bg-cream-deep">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="How We Work"
                title="Our 5 core service pillars"
                lede="The consistent framework behind everything we deliver."
              />
              <div className="mt-8 rounded-3xl bg-forest-deep p-8 text-cream">
                <h3 className="font-display text-2xl uppercase text-cream">
                  Want to know more?
                </h3>
                <p className="mt-2.5 text-[0.97rem] leading-relaxed text-cream/80">
                  Explore each pillar and our six active programs in detail on
                  our Work page.
                </p>
                <div className="mt-6">
                  <CTAButton href="/our-work" variant="lime" withArrow>
                    Our Work
                  </CTAButton>
                </div>
              </div>
            </Reveal>

            <div className="divide-y divide-forest-deep/15 border-y border-forest-deep/15">
              {pillars.map((pillar, i) => (
                <Reveal key={pillar.slug} delay={i * 0.06}>
                  <article className="py-7">
                    <div className="flex items-start gap-5">
                      <span className="font-mono text-sm font-semibold text-orange">
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl uppercase text-forest-deep">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 leading-relaxed text-ink-soft">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WhoWeServe />

      {/* Leadership */}
      <section className="section-y bg-forest text-cream">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeading
                dark
                eyebrow="Leadership"
                title="The people who lead our work"
                lede="Guided by founders and advisors deeply committed to vulnerable children and older people."
              />
            </Reveal>
            <Reveal delay={0.12}>
              <CTAButton href="/team" variant="lime" withArrow>
                Meet the whole team
              </CTAButton>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((member, i) => (
              <Reveal key={member.id} delay={i * 0.1}>
                <article className="rounded-3xl border border-cream/15 bg-forest-deep/45 p-5">
                  <TeamPhoto
                    src={member.photo}
                    alt={`Portrait of ${member.name}`}
                    name={member.name}
                  />
                  <span className="mt-5 block font-mono text-xs uppercase tracking-[0.14em] text-lime">
                    {member.role}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl uppercase text-cream">
                    {member.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-cream/75">
                    {member.bio}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SupportCTA />
    </>
  );
}
