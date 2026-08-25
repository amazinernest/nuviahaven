import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TeamPhoto from "@/components/TeamPhoto";
import { team } from "@/lib/team";

export default function Team() {
  const featured = team.slice(0, 3);

  return (
    <section className="section-y bg-paper">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Our People"
            title="The team behind Nuvia Haven"
            lede="The people who founded Nuvia Haven and now carry its work forward — with care, competence, and commitment."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((member, i) => (
            <Reveal key={member.id} delay={i * 0.1}>
              <article className="group">
                <TeamPhoto
                  src={member.photo}
                  alt={`Portrait of ${member.name}`}
                  name={member.name}
                />
                <span className="mt-4 block font-mono text-xs uppercase tracking-[0.12em] text-clay">
                  {member.role}
                </span>
                <h3 className="mt-1 font-display text-xl">{member.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {member.bio}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <CTAButton href="/team" variant="dark" withArrow>
            Meet the whole team
          </CTAButton>
        </Reveal>
      </div>
    </section>
  );
}