import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import { organization } from "@/lib/organization";

export default function MissionVision() {
  return (
    <section className="section-y relative overflow-hidden bg-forest-deep text-cream">
      <SectionBackdrop variant="deep" />
      <div className="container-x relative z-10">
        <Reveal className="max-w-3xl">
          <span className="eyebrow on-dark">Why We Exist</span>
          <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl">
            Our vision, our mission
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/75">
            A short vision of the future we believe in — and the mission that
            guides us toward it every day.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col justify-between rounded-3xl border border-cream/15 bg-forest/70 p-9 lg:p-11">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-lime">
                  Our Vision
                </span>
                <h3 className="mt-6 text-balance font-serif text-2xl italic leading-snug text-cream sm:text-3xl">
                  &ldquo;{organization.vision}&rdquo;
                </h3>
              </div>
              <div className="mt-8 h-1 w-16 rounded-full bg-lime" aria-hidden />
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="flex h-full flex-col justify-between rounded-3xl border border-cream/15 bg-cream/5 p-9 lg:p-11">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-orange">
                  Our Mission
                </span>
                <p className="mt-6 text-lg leading-relaxed text-cream/90">
                  {organization.mission}
                </p>
              </div>
              <div className="mt-8 h-1 w-16 rounded-full bg-orange" aria-hidden />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
