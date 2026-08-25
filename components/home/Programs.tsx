import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { IconArrowRight } from "@/components/icons";
import { programs } from "@/lib/programs";
import { cn } from "@/lib/utils";

export default function Programs() {
  return (
    <section className="section-y bg-paper-deep">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Our Programs"
              title="Programs that protect, teach, and heal"
              lede="Every program is grounded in the needs of the people we serve and delivered by a small, dedicated team."
            />
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href="/our-work"
              className="mb-2 inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:text-clay hover:underline lg:mb-9"
            >
              View all our work <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, i) => (
            <Reveal
              key={program.slug}
              delay={(i % 3) * 0.1}
              className={cn(i === 0 && "md:col-span-2 lg:col-span-1", "h-full")}
            >
              <Link
                href={program.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-soft"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={program.image.src}
                    alt={program.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-forest/55 to-transparent" aria-hidden />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-[1.35rem]">{program.title}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">
                    {program.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-ink">
                    Learn more
                    <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}