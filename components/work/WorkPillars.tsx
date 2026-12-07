import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import { pillars } from "@/lib/pillars";

export default function WorkPillars() {
  return (
    <section className="section-y bg-cream-deep">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="The Framework"
              title="Our 5 core service pillars"
              lede="Every program below belongs to one of these five pillars — the consistent framework behind all our work."
            />
            <div className="mt-8 rounded-3xl bg-forest-deep p-8 text-cream">
              <span className="font-mono text-xs uppercase tracking-widest text-lime">
                Get Involved
              </span>
              <h3 className="mt-3 font-display text-2xl uppercase text-cream">
                There&rsquo;s a role for you
              </h3>
              <p className="mt-2.5 text-[0.97rem] leading-relaxed text-cream/80">
                Fund a pillar, donate supplies, or volunteer your time.
              </p>
              <div className="mt-6">
                <CTAButton href="/contact" variant="lime" withArrow>
                  Get Involved
                </CTAButton>
              </div>
            </div>
          </Reveal>

          <div className="divide-y divide-forest-deep/15 border-y border-forest-deep/15">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.slug} delay={i * 0.06}>
                <article className="py-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                    <span className="font-mono text-sm font-semibold text-orange">
                      0{i + 1}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-2xl uppercase text-forest-deep sm:text-[1.75rem]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 leading-relaxed text-ink-soft">
                        {pillar.summary}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {pillar.whatWeProvide.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-forest-deep/15 bg-cream px-3.5 py-1 text-xs font-medium text-ink"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
