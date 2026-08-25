import Reveal from "@/components/Reveal";
import TeamPhoto from "@/components/TeamPhoto";
import { team } from "@/lib/team";

export default function TeamMemberGrid() {
  return (
    <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member, i) => (
        <Reveal key={member.id} delay={(i % 3) * 0.1}>
          <article className="group">
            <TeamPhoto
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              name={member.name}
            />
            <span className="mt-5 block font-mono text-xs uppercase tracking-[0.12em] text-clay">
              {member.role}
            </span>
            <h2 className="mt-1.5 font-display text-xl">{member.name}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
              {member.bio}
            </p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}