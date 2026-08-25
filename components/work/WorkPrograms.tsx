import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { programs } from "@/lib/programs";

export default function WorkPrograms() {
  return (
    <section className="section-y bg-paper">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="In Action"
            title="Programs grounded in real need"
            lede="Six areas of work that turn our pillars into daily reality for vulnerable children, older people, and their communities."
          />
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, i) => (
            <Reveal key={program.slug} delay={(i % 3) * 0.1}>
              <article className="group h-full overflow-hidden rounded-3xl border border-paper-line bg-white transition-all duration-500 hover:-translate-y-2 hover:shadow-card">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={program.image.src}
                    alt={program.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent"
                    aria-hidden
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-xl">{program.title}</h3>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-ink-soft">
                    {program.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}