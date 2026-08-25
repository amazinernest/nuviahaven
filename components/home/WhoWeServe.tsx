import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { IconArrowRight } from "@/components/icons";
import { images } from "@/lib/images";

const areas = [
  {
    title: "Vulnerable Children",
    href: "/children",
    image: images.heroChildren,
    points: ["Safety and shelter", "Education", "Healthcare"],
    note: "Street-connected children deserve protection, learning, and a real chance to thrive.",
  },
  {
    title: "Older People",
    href: "/older-people",
    image: images.olderCare,
    points: ["Residential care", "Healthcare and nutrition", "Companionship and dignity"],
    note: "Older people deserve to be cared for with respect, warmth, and dignity.",
  },
];

export default function WhoWeServe() {
  return (
    <section className="section-y bg-paper-deep">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow on-dark">Whom We Serve</span>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-display text-3xl sm:text-4xl lg:text-[2.9rem]">
            Two groups we walk beside, every day
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-ink-soft">
            Our work centers on the people who need it most — and we are
            committed to serving them with compassion and dignity.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {areas.map((area, i) => (
            <Reveal key={area.title} delay={i * 0.12}>
              <Link
                href={area.href}
                className="group block overflow-hidden rounded-3xl bg-paper shadow-card transition-shadow duration-500 hover:shadow-soft"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={area.image.src}
                    alt={area.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" aria-hidden />
                  <span className="absolute bottom-5 left-6 font-display text-2xl text-paper sm:text-3xl">
                    {area.title}
                  </span>
                </div>
                <div className="p-8">
                  <ul className="flex flex-wrap gap-2">
                    {area.points.map((point) => (
                      <li
                        key={point}
                        className="rounded-full border border-paper-line px-3.5 py-1 text-xs font-medium text-ink-soft"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 leading-relaxed text-ink-soft">{area.note}</p>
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