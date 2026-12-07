import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import TeamPhoto from "@/components/TeamPhoto";
import { team } from "@/lib/team";

export default function Team() {
  const featured = team.slice(0, 3);

  return (
    <section className="section-y relative overflow-hidden bg-forest text-cream">
      <SectionBackdrop variant="forest" />
      <div className="container-x relative z-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <span className="eyebrow on-dark">Our People</span>
            <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] text-cream sm:text-5xl">
              The team behind Nuvia Haven
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-cream/75">
              The people who founded Nuvia Haven and now carry its work forward
              — with care, competence, and commitment.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <CTAButton href="/team" variant="lime" withArrow>
              Meet the whole team
            </CTAButton>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((member, i) => (
            <Reveal key={member.id} delay={i * 0.1}>
              <article className="group rounded-3xl border border-cream/15 bg-forest-deep/45 p-5 transition-colors hover:border-lime/50">
                <TeamPhoto
                  src={member.photo}
                  alt={`Portrait of ${member.name}`}
                  name={member.name}
                />
                <span className="mt-5 block font-mono text-xs uppercase tracking-[0.14em] text-lime">
                  {member.role}
                </span>
                <h3 className="mt-1.5 font-display text-2xl uppercase text-cream">
                  {member.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/75">
                  {member.bio}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
