import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import WhoWeServe from "@/components/home/WhoWeServe";
import SupportCTA from "@/components/home/SupportCTA";
import WorkPillars from "@/components/work/WorkPillars";
import WorkPrograms from "@/components/work/WorkPrograms";
import { organization } from "@/lib/organization";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore how Nuvia Haven works through five core service pillars and six programs — shelter, education, older people care, healthcare, and community support.",
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our Work"
        title="How we bring hope to life"
        lede="A clear framework of five pillars and six focused programs — each turning care into shelter, learning, health, and dignity for the people we serve."
      />

      <WorkPillars />
      <WorkPrograms />

      <section className="section-y relative overflow-hidden bg-forest-deep text-cream">
        <SectionBackdrop variant="deep" />
        <div className="container-x relative z-10">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal variant="fade-right">
              <span className="eyebrow on-dark">Measured Against Our Aim</span>
              <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl">
                Everything serves one aim
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-cream/85">
                {organization.aim}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {organization.sdgs.map((sdg) => (
                  <span
                    key={sdg.number}
                    className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-forest px-4 py-2 text-sm font-medium text-cream"
                  >
                    <span className="font-mono text-lime">SDG {sdg.number}</span>
                    {sdg.title}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal variant="fade-left">
              <div className="grid grid-cols-2 gap-6">
                {organization.impactStats.slice(0, 4).map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-cream/15 bg-forest/70 p-8 text-center"
                  >
                    <p className="font-display text-5xl font-extrabold text-lime sm:text-6xl">
                      {stat.value}
                      {stat.suffix}
                    </p>
                    <p className="mt-3 font-mono text-xs uppercase tracking-wider text-cream/80">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WhoWeServe />
      <SupportCTA />
    </>
  );
}