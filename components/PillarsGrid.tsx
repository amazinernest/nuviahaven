import type { ComponentType, SVGProps } from "react";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import {
  IconHouse,
  IconBook,
  IconHeartHand,
  IconStethoscope,
  IconLeaf,
} from "@/components/icons";
import { pillars, type Pillar } from "@/lib/pillars";

const pillarIcons: ComponentType<SVGProps<SVGSVGElement>>[] = [
  IconHouse,
  IconBook,
  IconHeartHand,
  IconStethoscope,
  IconLeaf,
];

type PillarsGridProps = {
  cta?: {
    title: string;
    body: string;
    label: string;
    href: string;
  };
};

export default function PillarsGrid({ cta }: PillarsGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {pillars.map((pillar, i) => (
        <PillarCard key={pillar.slug} pillar={pillar} index={i} />
      ))}
      {cta && (
        <Reveal delay={0.2}>
          <article className="flex h-full flex-col justify-center rounded-3xl bg-forest p-8 text-paper">
            <h3 className="font-display text-2xl">{cta.title}</h3>
            <p className="mt-4 leading-relaxed text-paper/80">{cta.body}</p>
            <div className="mt-7">
              <CTAButton href={cta.href} variant="primary" withArrow>
                {cta.label}
              </CTAButton>
            </div>
          </article>
        </Reveal>
      )}
    </div>
  );
}

export function PillarCard({
  pillar,
  index,
  detailed = false,
}: {
  pillar: Pillar;
  index: number;
  detailed?: boolean;
}) {
  const Icon = pillarIcons[index] ?? IconLeaf;
  return (
    <Reveal delay={(index % 3) * 0.1}>
      <article className="group relative h-full rounded-3xl border border-paper-line bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-card">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-paper-deep text-clay transition-all duration-500 group-hover:rotate-[-8deg] group-hover:scale-105 group-hover:bg-gold group-hover:text-forest">
          <Icon className="h-7 w-7" />
        </div>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-clay">
          Pillar {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="mt-2 font-display text-xl">{pillar.title}</h3>
        <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">
          {pillar.summary}
        </p>
        {detailed && (
          <ul className="mt-5 space-y-2 border-t border-paper-line pt-5">
            {pillar.whatWeProvide.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-gold" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        )}
      </article>
    </Reveal>
  );
}