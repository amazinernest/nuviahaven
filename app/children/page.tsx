import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import ChildrenStory from "@/components/children/ChildrenStory";
import SupportCTA from "@/components/home/SupportCTA";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Programs for Children",
  description:
    "How Nuvia Haven protects and empowers street-connected children through safe shelter, education, healthcare, and reintegration support.",
};

const ways = [
  {
    title: "Children who live or work on the street",
    body: "We meet children where they are, offering them a way out of danger and into care.",
  },
  {
    title: "Children at risk of exploitation",
    body: "Abuse, neglect, and exploitation are never acceptable — we act to protect children from harm.",
  },
  {
    title: "Children denied education",
    body: "Through scholarships and learning support we reopen doors that poverty had closed.",
  },
  {
    title: "Children living in difficult conditions",
    body: "Every child should have food, a place to sleep, and someone who believes in them.",
  },
];

export default function ChildrenPage() {
  return (
    <>
      <PageHero
        breadcrumb="Children"
        title="A safe haven for vulnerable children"
        lede="We protect street-connected children and help them rebuild their lives through shelter, education, healthcare, and reintegration support."
      />

      <ChildrenStory />

      <section className="section-y bg-forest text-paper">
        <div className="horizon" aria-hidden />
        <div className="container-x relative z-10">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Who We Help"
              title="Children who need us most"
              lede="We prioritize the children with the fewest options and the greatest need."
            />
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {ways.map((way, i) => (
              <Reveal key={way.title} delay={(i % 2) * 0.1}>
                <article className="h-full rounded-3xl border border-paper/15 bg-paper/5 p-8">
                  <span className="font-mono text-xs text-gold-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-xl">{way.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-paper/80">
                    {way.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <div className="overflow-hidden rounded-3xl bg-paper-deep shadow-soft">
            <div className="grid items-center lg:grid-cols-2">
              <Reveal variant="fade-right">
                <div className="p-9 lg:p-14">
                  <span className="eyebrow">Stand With a Child</span>
                  <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl">
                    You can change a child&rsquo;s story
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                    A donation can fund shelter, school fees, meals, or medical
                    care. Your support is the difference between the street and
                    a future with hope.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <CTAButton href="/contact" variant="primary" withArrow>
                      Support a Child
                    </CTAButton>
                    <CTAButton href="/our-work" variant="dark">
                      Our Work
                    </CTAButton>
                  </div>
                </div>
              </Reveal>
              <Reveal variant="fade-left">
                <div className="relative h-72 lg:h-full lg:min-h-[420px]">
                  <Image
                    src={images.childStudy.src}
                    alt={images.childStudy.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <SupportCTA />
    </>
  );
}