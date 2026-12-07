import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";

const impactAreas = [
  {
    title: "Protection that lasts",
    body: "Street-connected children find safe shelter, nourishment, and adults they can trust — a foundation for everything else.",
  },
  {
    title: "Education that opens doors",
    body: "Scholarships, tutoring, and skills training turn vulnerability into ability, and ability into a future.",
  },
  {
    title: "Care that restores dignity",
    body: "Residential care and companionship give older people safety, nutrition, and the respect they have earned.",
  },
];

export default function Stories() {
  return (
    <section className="section-y relative overflow-hidden bg-cream">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="fade-left">
            <figure>
              <div className="relative aspect-[4/5] max-w-md overflow-hidden rounded-3xl border border-forest-deep/15 shadow-soft">
                <Image
                  src="/images/organization/haven-impact-collage.jpg"
                  alt="Nuvia Haven impact collage featuring team, outreach programs, and youth support"
                  fill
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-7 max-w-md">
                <span className="font-serif text-2xl italic leading-snug text-forest-deep sm:text-3xl">
                  &ldquo;Every child deserves safety. Every older person deserves
                  dignity. Every life deserves hope.&rdquo;
                </span>
                <span className="mt-3 block font-mono text-xs uppercase tracking-[0.16em] text-orange">
                  Our founding conviction
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal variant="fade-right">
              <span className="eyebrow">Impact in Action</span>
              <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] text-forest-deep sm:text-5xl">
                How our care becomes a real difference
              </h2>
            </Reveal>

            <div className="mt-10 space-y-8">
              {impactAreas.map((item, i) => (
                <Reveal
                  key={item.title}
                  delay={i * 0.1}
                  className="border-l-4 border-orange pl-6"
                >
                  <h3 className="font-display text-2xl uppercase text-forest-deep">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10">
              <CTAButton href="/gallery" variant="dark" size="lg" withArrow>
                See our work in photos
              </CTAButton>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
