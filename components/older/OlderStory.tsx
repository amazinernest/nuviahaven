import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";

const ways = [
  {
    title: "Residential care",
    body: "Safe, comfortable homes where older people live among people who care for them as family.",
  },
  {
    title: "Healthcare and nutrition",
    body: "Access to medical attention, medicines, and balanced meals that support health in later life.",
  },
  {
    title: "Companionship",
    body: "Something as simple as conversation and being remembered — it restores dignity and joy.",
  },
  {
    title: "Day support",
    body: "Activities and support that keep older people engaged, active, and connected to community.",
  },
];

export default function OlderStory() {
  return (
    <section className="section-y bg-paper-deep">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="fade-right">
            <div className="relative flex h-[380px] items-end sm:h-[430px]">
              <Image
                src="/images/organization/elderly-care-gathering.jpg"
                alt="Elderly community members gathered outdoors with caregivers"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="left-0 top-0 h-[64%] w-[62%] rounded-2xl object-cover shadow-card"
              />
              <Image
                src="/images/organization/haven-team-building.jpg"
                alt="Nuvia Haven team members providing support"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="bottom-0 right-0 h-[50%] w-[50%] rounded-2xl border-[6px] border-paper object-cover shadow-card"
              />
            </div>
          </Reveal>
          <Reveal variant="fade-left">
            <span className="eyebrow">Older People Care</span>
            <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl lg:text-[2.7rem]">
              No one should face their later years alone
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Many older people in our communities are abandoned, neglected, or
              left to live in difficult conditions. Nuvia Haven walks beside
              them with residential care, healthcare, good nutrition, and the
              simple gift of companionship.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              We believe older people deserve to live out their years with
              dignity — and that caring for them is one of the most human
              things we can do.
            </p>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <SectionHeading
              eyebrow="How We Care"
              title="Four ways we stand with older people"
              lede="Practical care that never forgets the person behind it."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ways.map((item, i) => (
              <Reveal key={item.title} delay={(i % 4) * 0.08}>
                <article className="h-full rounded-3xl border border-paper-line bg-white p-7">
                  <span className="font-mono text-xs text-gold-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-lg">{item.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}