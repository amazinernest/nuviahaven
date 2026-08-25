import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import PillarsGrid from "@/components/PillarsGrid";

export default function Pillars() {
  return (
    <section className="section-y bg-paper">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Our Framework"
            title="Our 5 core service pillars"
            lede="Everything we do fits within one consistent framework — created around the real needs of the children and older people we serve."
          />
        </Reveal>
        <div className="mt-14">
          <PillarsGrid
            cta={{
              title: "One mission, five pillars",
              body: "From rescue and shelter to education, healthcare, and community support — each pillar works together to protect, restore, and uplift.",
              label: "Explore Our Work",
              href: "/our-work",
            }}
          />
        </div>
      </div>
    </section>
  );
}