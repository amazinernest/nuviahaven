import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import CTAButton from "@/components/CTAButton";
import { pillars } from "@/lib/pillars";

export default function Pillars() {
  return (
    <section className="section-y relative overflow-hidden bg-cream">
      <SectionBackdrop variant="cream" />
      <div className="container-x relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow">Our Framework</span>
            <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] text-forest-deep sm:text-5xl">
              Our 5 core service pillars
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Everything we do fits within one consistent framework — created
              around the real needs of the children and older people we serve.
            </p>

            <div className="mt-8 rounded-3xl bg-forest-deep p-8 text-cream">
              <span className="font-mono text-xs uppercase tracking-widest text-lime">
                One Mission, Five Pillars
              </span>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-cream/80">
                From rescue and shelter to education, healthcare, and community
                support — each pillar works together to protect, restore, and
                uplift.
              </p>
              <div className="mt-6">
                <CTAButton href="/our-work" variant="lime" withArrow>
                  Explore Our Work
                </CTAButton>
              </div>
            </div>
          </Reveal>

          <div className="divide-y divide-forest-deep/15 border-y border-forest-deep/15">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.slug} delay={i * 0.06}>
                <article className="group py-8 transition-colors">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                    <span className="font-mono text-sm font-semibold text-orange">
                      0{i + 1}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-2xl uppercase text-forest-deep transition-colors group-hover:text-orange sm:text-[1.75rem]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[1rem] leading-relaxed text-ink-soft">
                        {pillar.summary}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {pillar.whatWeProvide.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-forest-deep/15 bg-cream-deep px-3.5 py-1 text-xs font-medium text-ink"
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
