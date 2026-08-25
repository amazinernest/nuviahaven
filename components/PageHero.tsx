import Link from "next/link";
import Reveal from "@/components/Reveal";

type PageHeroProps = {
  breadcrumb: string;
  title: string;
  lede?: string;
  /** Link label for the earlier breadcrumb segment (defaults to Home). */
  home?: string;
};

export default function PageHero({ breadcrumb, title, lede, home = "Home" }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest pb-16 pt-36 text-paper lg:pb-20 lg:pt-44">
      <div className="horizon opacity-70" aria-hidden />
      <div className="container-x relative z-10">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono text-xs tracking-wide text-gold-soft/80">
            <Link href="/" className="transition-colors hover:text-gold">
              {home}
            </Link>
            <span aria-hidden className="text-paper/40">
              /
            </span>
            <span aria-current="page">{breadcrumb}</span>
          </nav>
          <h1 className="max-w-3xl text-balance font-display text-4xl sm:text-5xl lg:text-[3.6rem]">
            {title}
          </h1>
          {lede && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/80">
              {lede}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}