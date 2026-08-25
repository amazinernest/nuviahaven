import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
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

      <section className="section-y bg-forest text-paper">
        <div className="horizon" aria-hidden />
        <div className="container-x relative z-10">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal variant="fade-right">
              <span className="eyebrow on-dark">Measured Against Our Aim</span>
              <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl lg:text-[2.7rem]">
                Everything serves one aim
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-paper/85">
                {organization.aim}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {organization.sdgs.map((sdg) => (
                  <span
                    key={sdg.number}
                    className="inline-flex items-center gap-2 rounded-full border border-paper/15 bg-paper/5 px-4 py-2 text-sm font-medium text-paper/90"
                  >
                    <span className="font-mono text-gold-soft">SDG {sdg.number}</span>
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
                    className="rounded-3xl border border-paper/15 bg-paper/5 p-8 text-center"
                  >
                    <p className="font-display text-5xl text-gold-soft">
                      {stat.value}
                      {stat.suffix}
                    </p>
                    <p className="mt-3 text-sm leading-snug text-paper/80">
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