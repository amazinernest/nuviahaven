import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";

type PageHeroProps = {
  breadcrumb: string;
  title: string;
  lede?: string;
  /** Link label for the earlier breadcrumb segment (defaults to Home). */
  home?: string;
};

export default function PageHero({
  breadcrumb,
  title,
  lede,
  home = "Home",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest pb-16 pt-36 text-cream lg:pb-24 lg:pt-44">
      <SectionBackdrop variant="forest" />
      <div className="container-x relative z-10">
        <Reveal>
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-cream/70"
          >
            <Link href="/" className="transition-colors hover:text-lime">
              {home}
            </Link>
            <span aria-hidden className="text-cream/40">
              /
            </span>
            <span aria-current="page" className="text-lime">
              {breadcrumb}
            </span>
          </nav>
          <h1 className="max-w-4xl text-balance font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.02em] text-cream sm:text-5xl lg:text-[4.2rem]">
            {title}
          </h1>
          {lede && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/80 sm:text-xl">
              {lede}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
