import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import { IconArrowRight } from "@/components/icons";
import { images } from "@/lib/images";

const areas = [
  {
    index: "01",
    title: "Vulnerable Children",
    href: "/children",
    image: images.heroChildren,
    points: ["Safety and shelter", "Education", "Healthcare"],
    note: "Street-connected children deserve protection, learning, and a real chance to thrive.",
  },
  {
    index: "02",
    title: "Older People",
    href: "/older-people",
    image: images.olderCare,
    points: ["Residential care", "Healthcare and nutrition", "Companionship and dignity"],
    note: "Older people deserve to be cared for with respect, warmth, and dignity.",
  },
];

export default function WhoWeServe() {
  return (
    <section className="section-y relative overflow-hidden bg-cream-deep">
      <SectionBackdrop variant="cream" />
      <div className="container-x relative z-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Whom We Serve</span>
            <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] text-forest-deep sm:text-5xl">
              Two groups we walk beside, every day
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-md">
            <p className="text-lg leading-relaxed text-ink-soft">
              Our work centers on the people who need it most — and we are
              committed to serving them with compassion and dignity.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {areas.map((area, i) => (
            <Reveal key={area.title} delay={i * 0.12}>
              <Link
                href={area.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-deep/12 bg-cream transition-all duration-500 hover:-translate-y-1.5 hover:border-forest-deep/30 hover:shadow-soft"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={area.image.src}
                    alt={area.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/15 to-transparent"
                    aria-hidden
                  />
                  <span className="absolute left-6 top-6 rounded-full bg-lime px-3.5 py-1 font-mono text-xs font-semibold text-forest-deep">
                    {area.index}
                  </span>
                  <h3 className="absolute bottom-6 left-6 font-display text-3xl uppercase text-cream sm:text-4xl">
                    {area.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col justify-between p-8">
                  <div>
                    <ul className="flex flex-wrap gap-2">
                      {area.points.map((point) => (
                        <li
                          key={point}
                          className="rounded-full border border-forest-deep/15 bg-cream-deep px-3.5 py-1 text-xs font-semibold text-ink"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-[1.02rem] leading-relaxed text-ink-soft">
                      {area.note}
                    </p>
                  </div>

                  <span className="mt-7 inline-flex items-center gap-2 font-semibold text-orange transition-colors group-hover:text-forest-deep">
                    Learn more
                    <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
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
