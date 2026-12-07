import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TeamMemberGrid from "@/components/team/TeamMemberGrid";
import SupportCTA from "@/components/home/SupportCTA";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the founders, coordinators, advisors, and staff who lead and support the work of Nuvia Haven Charity Foundation.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        breadcrumb="Our Team"
        title="The people who carry our work"
        lede="From the founder to the advisors guiding us, every member of the Nuvia Haven team is united by a commitment to vulnerable children and older people."
      />

      <section className="section-y bg-cream">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our People"
              title="Team members and advisors"
              lede="Real people, doing real work for the children and older people we serve."
            />
          </Reveal>
          <div className="mt-14">
            <TeamMemberGrid />
          </div>
        </div>
      </section>

      <SupportCTA />
    </>
  );
}