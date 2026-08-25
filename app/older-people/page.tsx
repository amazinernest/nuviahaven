import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTAButton from "@/components/CTAButton";
import OlderStory from "@/components/older/OlderStory";
import SupportCTA from "@/components/home/SupportCTA";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Older People Care",
  description:
    "How Nuvia Haven cares for older people with dignity — residential care, healthcare, nutrition, and companionship.",
};

const ways = [
  {
    title: "Older people who live alone",
    body: "We bring companionship and dependable care to those without family nearby.",
  },
  {
    title: "Older people abandoned or neglected",
    body: "In their later years, no one should feel unwanted. We offer respect, warmth, and belonging.",
  },
  {
    title: "Older people in difficult conditions",
    body: "Safe housing, food, and access to healthcare restore dignity and well-being.",
  },
  {
    title: "Families caring for elderly relatives",
    body: "We work with families to lighten the burden of care and share the responsibility.",
  },
];

export default function OlderPeoplePage() {
  return (
    <>
      <PageHero
        breadcrumb="Older People"
        title="Care, dignity, and companionship in later life"
        lede="We ensure older people live with the respect they deserve — through residential care, healthcare, nutrition, and the warmth of community."
      />

      <OlderStory />

      <section className="section-y bg-forest text-paper">
        <div className="horizon" aria-hidden />
        <div className="container-x relative z-10">
          <Reveal>
            <SectionHeading
              dark
              eyebrow="Who We Help"
              title="Older people who need us most"
              lede="We accompany those who have given so much and now need a hand to hold."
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
                <div className="relative h-72 lg:h-full lg:min-h-[420px] lg:order-2">
                  <Image
                    src={images.olderCare.src}
                    alt={images.olderCare.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal variant="fade-left">
                <div className="p-9 lg:p-14">
                  <span className="eyebrow">Honor Their Years</span>
                  <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl">
                    Let&rsquo;s make their golden years golden
                  </h2>
                  <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                    Your support provides housing, healthcare, meals, and the
                    quiet dignity of being remembered. Every older person we
                    care for knows someone stood up for them.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <CTAButton href="/contact" variant="primary" withArrow>
                      Support Our Work
                    </CTAButton>
                    <CTAButton href="/our-work" variant="dark">
                      Our Work
                    </CTAButton>
                  </div>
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