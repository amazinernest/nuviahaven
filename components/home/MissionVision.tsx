import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { organization } from "@/lib/organization";

export default function MissionVision() {
  return (
    <section className="section-y bg-forest text-paper">
      <div className="horizon" aria-hidden />
      <div className="container-x relative z-10">
        <Reveal>
          <SectionHeading
            dark
            eyebrow="Why We Exist"
            title="Our vision, our mission"
            lede="A short vision of the future we believe in — and the mission that guides us toward it every day."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-3xl border border-paper/15 bg-paper/5 p-9 backdrop-blur-sm lg:p-11">
              <span className="font-display text-6xl italic leading-none text-gold-soft" aria-hidden>
                &ldquo;
              </span>
              <span className="mb-4 block font-mono text-xs uppercase tracking-[0.16em] text-gold-soft">
                Our Vision
              </span>
              <h3 className="text-balance font-display text-2xl leading-snug lg:text-[1.7rem]">
                {organization.vision}
              </h3>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="h-full rounded-3xl border border-paper/15 bg-paper/5 p-9 backdrop-blur-sm lg:p-11">
              <span className="mb-4 block font-mono text-xs uppercase tracking-[0.16em] text-gold-soft">
                Our Mission
              </span>
              <p className="leading-relaxed text-paper/90">
                {organization.mission}
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}