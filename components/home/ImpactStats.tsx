"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { organization } from "@/lib/organization";

function Counter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            if (reduce) {
              setDisplay(value);
              return;
            }
            const duration = 1500;
            const start = performance.now();
            const tick = (now: number) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplay(Math.round(eased * value));
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="px-6 py-10 text-center sm:py-12">
      <span className="block font-mono text-4xl text-gold sm:text-[2.9rem]">
        {display}
        {suffix}
      </span>
      <span className="mt-3 block text-sm text-paper/75">{label}</span>
    </div>
  );
}

export default function ImpactStats() {
  return (
    <section className="bg-forest-mid py-4">
      <div className="container-x">
        <Reveal>
          <div className="grid grid-cols-2 divide-paper/10 rounded-2xl bg-paper/5 md:divide-x lg:grid-cols-4">
            {organization.impactStats.map((stat) => (
              <Counter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}