import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { IconArrowRight } from "@/components/icons";
import { programs } from "@/lib/programs";
import { cn } from "@/lib/utils";

export default function WorkPrograms() {
  return (
    <section className="section-y bg-cream">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="In Action"
            title="Programs grounded in real need"
            lede="Six areas of work that turn our pillars into daily reality for vulnerable children, older people, and their communities."
          />
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, i) => {
            const isFeatured = i === 0;
            return (
              <Reveal
                key={program.slug}
                delay={(i % 3) * 0.08}
                className={cn(isFeatured && "md:col-span-2", "h-full")}
              >
                <article
                  className={cn(
                    "group flex h-full overflow-hidden rounded-3xl border border-forest-deep/12 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-forest-deep/30 hover:shadow-soft",
                    isFeatured
                      ? "flex-col lg:grid lg:grid-cols-[1.1fr_1fr]"
                      : "flex-col"
                  )}
                >
                  <div
                    className={cn(
                      "relative overflow-hidden",
                      isFeatured
                        ? "aspect-[16/10] lg:aspect-auto lg:min-h-[300px]"
                        : "aspect-[16/10]"
                    )}
                  >
                    <Image
                      src={program.image.src}
                      alt={program.image.alt}
                      fill
                      sizes={
                        isFeatured
                          ? "(max-width: 1024px) 100vw, 45vw"
                          : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-cream/95 px-3 py-1 font-mono text-[0.7rem] font-semibold text-forest-deep">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                    <div>
                      <h3 className="font-display text-2xl uppercase text-forest-deep">
                        {program.title}
                      </h3>
                      <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                        {program.description}
                      </p>
                    </div>
                    <Link
                      href={program.href}
                      className="mt-6 inline-flex items-center gap-2 font-semibold text-orange transition-colors hover:text-forest-deep"
                    >
                      Explore focus area
                      <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
