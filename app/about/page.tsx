import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TeamPhoto from "@/components/TeamPhoto";
import PillarsGrid from "@/components/PillarsGrid";
import WhoWeServe from "@/components/home/WhoWeServe";
import SupportCTA from "@/components/home/SupportCTA";
import { images } from "@/lib/images";
import { organization } from "@/lib/organization";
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

      <section className="section-y bg-paper">
        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal variant="fade-left">
              <div className="relative flex h-[380px] items-end sm:h-[420px]">
                <Image
                  src="/images/organization/haven-team-building.jpg"
                  alt="Nuvia Haven official team standing outside foundation building"
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="left-0 top-0 h-[62%] w-[62%] rounded-2xl object-cover shadow-card"
                />
                <Image
                  src="/images/organization/elderly-care-gathering.jpg"
                  alt="Elderly community members receiving care"
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="bottom-0 right-0 h-[50%] w-[52%] rounded-2xl border-[6px] border-paper object-cover shadow-card"
                />
              </div>
            </Reveal>
            <Reveal variant="fade-right">
              <span className="eyebrow">Who We Are</span>
              <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl lg:text-[2.7rem]">
                A nonprofit that stands with those who need it most
              </h2>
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

      <section className="section-y bg-paper-deep">
        <div className="container-x">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal variant="fade-right">
              <span className="eyebrow">Our Aim</span>
              <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl lg:text-[2.7rem]">
                What we are here to do
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-ink-soft">
                {organization.aim}
              </p>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">
                Our work aligns with the United Nations Sustainable Development
                Goals &mdash; SDG 3 (Good Health and Well-being) and SDG 4
                (Quality Education) &mdash; guiding how we protect health and
                open doors to learning.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {organization.sdgs.map((sdg) => (
                  <span
                    key={sdg.number}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink shadow-soft"
                  >
                    <span className="font-mono text-gold-soft">SDG {sdg.number}</span>
                    {sdg.title}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal variant="fade-left">
              <div className="relative flex h-[360px] items-end sm:h-[400px]">
                <Image
                  src="/images/organization/youth-community-bridge.jpg"
                  alt="Outreach team supporting street connected children under overpass"
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="left-0 top-0 h-[60%] w-[62%] rounded-2xl object-cover shadow-card"
                />
                <Image
                  src="/images/organization/youth-outreach-underpass.jpg"
                  alt="Research assistant outreach session under bridge"
                  fill
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="bottom-0 right-0 h-[48%] w-[50%] rounded-2xl border-[6px] border-paper object-cover shadow-card"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-y relative overflow-hidden bg-forest text-paper">
        <div className="horizon" aria-hidden />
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
              <article className="h-full rounded-3xl border border-paper/15 bg-paper/5 p-9 lg:p-11">
                <span className="mb-4 block font-mono text-xs uppercase tracking-[0.16em] text-gold-soft">
                  Vision
                </span>
                <p className="text-balance font-display text-2xl leading-snug lg:text-[1.8rem]">
                  {organization.vision}
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="h-full rounded-3xl border border-paper/15 bg-paper/5 p-9 lg:p-11">
                <span className="mb-4 block font-mono text-xs uppercase tracking-[0.16em] text-gold-soft">
                  Mission
                </span>
                <p className="leading-relaxed text-paper/90">
                  {organization.mission}
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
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
              <Reveal key={value.title} delay={(i % 3) * 0.1}>
                <article className="h-full rounded-3xl border border-paper-line bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
                  <span className="font-mono text-xs text-gold-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-xl">{value.title}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-ink-soft">
                    {value.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-paper-deep">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="How We Work"
              title="Our 5 core service pillars"
              lede="The consistent framework behind everything we deliver."
            />
          </Reveal>
          <div className="mt-14">
            <PillarsGrid
              cta={{
                title: "Want to know more?",
                body: "Explore each pillar in detail on our Work page.",
                label: "Our Work",
                href: "/our-work",
              }}
            />
          </div>
        </div>
      </section>

      <WhoWeServe />

      <section className="section-y bg-paper">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Leadership"
              title="The people who lead our work"
              lede="Guided by founders and advisors deeply committed to vulnerable children and older people."
            />
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((member, i) => (
              <Reveal key={member.id} delay={i * 0.1}>
                <article className="group">
                  <TeamPhoto
                    src={member.photo}
                    alt={`Portrait of ${member.name}`}
                    name={member.name}
                  />
                  <span className="mt-4 block font-mono text-xs uppercase tracking-[0.12em] text-clay">
                    {member.role}
                  </span>
                  <h3 className="mt-1 font-display text-xl">{member.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {member.bio}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <CTAButton href="/team" variant="dark" withArrow>
              Meet the whole team
            </CTAButton>
          </Reveal>
        </div>
      </section>

      <SupportCTA />
    </>
  );
}