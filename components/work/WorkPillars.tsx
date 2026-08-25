import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import PillarsGrid from "@/components/PillarsGrid";

export default function WorkPillars() {
  return (
    <section className="section-y bg-paper-deep">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="The Framework"
            title="Our 5 core service pillars"
            lede="Every program below belongs to one of these five pillars — the consistent framework behind all our work."
          />
        </Reveal>
        <div className="mt-14">
          <PillarsGrid
            cta={{
              title: "There&rsquo;s a role for you",
              body: "Fund a pillar, donate supplies, or volunteer your time.",
              label: "Get Involved",
              href: "/contact",
            }}
          />
        </div>
      </div>
    </section>
  );
}