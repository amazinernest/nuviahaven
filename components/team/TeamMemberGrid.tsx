import Reveal from "@/components/Reveal";
import TeamPhoto from "@/components/TeamPhoto";
import { team } from "@/lib/team";

export default function TeamMemberGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member, i) => (
        <Reveal key={member.id} delay={(i % 3) * 0.08}>
          <article className="group flex h-full flex-col rounded-3xl border border-forest-deep/12 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-forest-deep/30 hover:shadow-card">
            <TeamPhoto
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              name={member.name}
            />
            <span className="mt-5 block font-mono text-xs font-semibold uppercase tracking-[0.12em] text-orange">
              {member.role}
            </span>
            <h2 className="mt-1.5 font-display text-2xl uppercase text-forest-deep">
              {member.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
              {member.bio}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
