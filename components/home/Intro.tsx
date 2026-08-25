import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";
import { images } from "@/lib/images";

const highlights = [
  "Safe shelters that protect and nurture",
  "Healthcare and nutritional support",
  "Education opening doors to opportunity",
  "Older people care that restores dignity",
  "Community development that strengthens neighborhoods",
];

export default function Intro() {
  return (
    <section id="about" className="section-y bg-paper">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="fade-left">
            <div className="relative h-[420px]">
              <Image
                src="/images/organization/haven-team-building.jpg"
                alt="Nuvia Haven official team standing outside foundation building"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="absolute left-0 top-0 z-20 h-[68%] w-[62%] rounded-2xl object-cover shadow-card"
              />
              <Image
                src="/images/organization/elderly-care-gathering.jpg"
                alt="Elderly care gathering outdoors in Ibadan"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="absolute bottom-0 right-0 z-30 h-[54%] w-[50%] rounded-2xl border-[6px] border-paper object-cover shadow-card"
              />
              <Image
                src="/images/organization/youth-outreach-underpass.jpg"
                alt="Youth educational outreach under bridge"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="absolute right-[4%] top-[4%] z-10 h-[42%] w-[40%] rounded-2xl object-cover shadow-sm opacity-95"
              />
            </div>
          </Reveal>

          <Reveal variant="fade-right">
            <span className="eyebrow">Who We Are</span>
            <h2 className="mt-4 text-balance font-display text-3xl sm:text-4xl lg:text-[2.7rem]">
              A safe, nurturing haven for the most vulnerable people in our
              community
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Nuvia Haven is a Nigerian charity foundation serving
              street-connected children and older people who have been
              abandoned, neglected, or are living in difficult conditions.
              Through compassionate care, essential services, and community
              partnership, we work every day to reduce the cycle of poverty and
              neglect.
            </p>
            <ul className="mt-8 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-ink-soft">
                  <span className="mt-1 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-sage/20 text-sage">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={3}>
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <CTAButton href="/about" variant="dark" withArrow>
                Learn About Us
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}