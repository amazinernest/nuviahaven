import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { images } from "@/lib/images";

const milestones = [
  {
    title: "Safe shelter",
    body: "Street-connected children find a safe place to live, sleep, and feel at home — protected from abuse, exploitation, and neglect.",
  },
  {
    title: "Learning and skills",
    body: "Through scholarships, tutoring, and vocational training, children and young people build a real path toward independence.",
  },
  {
    title: "Health and nutrition",
    body: "Access to healthcare, nutritious meals, and clean living conditions that allow children to grow strong and well.",
  },
  {
    title: "Reintegration",
    body: "Wherever possible we work with families and communities to help children return to, and stay in, loving care.",
  },
];

export default function ChildrenStory() {
  return (
    <section className="section-y bg-paper-deep">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="fade-right">
            <span className="eyebrow">Street-Connected Children</span>
            <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl lg:text-[2.7rem]">
              Every child deserves safety and a fair chance
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Many children in Nigeria grow up on the streets — exposed to
              abuse, exploitation, and neglect. Nuvia Haven exists to give them
              a different story: one of shelter, learning, health, and hope.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Our approach is built on care, not charity for its own sake. We
              meet each child where they are and walk with them toward a safer
              and more independent future.
            </p>
          </Reveal>
          <Reveal variant="fade-left">
            <div className="relative flex h-[380px] items-end sm:h-[430px]">
              <Image
                src="/images/organization/youth-community-bridge.jpg"
                alt="Street connected children and outreach facilitators"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="left-0 top-0 h-[64%] w-[62%] rounded-2xl object-cover shadow-card"
              />
              <Image
                src="/images/organization/youth-outreach-underpass.jpg"
                alt="Research assistant outreach session with youth under bridge"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="bottom-0 right-0 h-[50%] w-[50%] rounded-2xl border-[6px] border-paper object-cover shadow-card"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <SectionHeading
              eyebrow="How We Help"
              title="A path from the street to a brighter future"
              lede="Four connected ways we support each child on their journey."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((item, i) => (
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