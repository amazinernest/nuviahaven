import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import Reveal from "@/components/Reveal";

const highlights = [
  "Safe shelters that protect and nurture",
  "Healthcare and nutritional support",
  "Education opening doors to opportunity",
  "Older people care that restores dignity",
  "Community development that strengthens neighborhoods",
];

export default function Intro() {
  return (
    <section id="about" className="section-y bg-cream">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal variant="fade-left">
            <div className="relative grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-3xl border border-forest-deep/10 shadow-card">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/images/organization/haven-team-building.jpg"
                    alt="Nuvia Haven official team standing outside foundation building"
                    fill
                    sizes="(max-width: 1024px) 65vw, 32vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="col-span-4 self-end overflow-hidden rounded-2xl border border-forest-deep/10 shadow-card">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/images/organization/youth-outreach-underpass.jpg"
                    alt="Youth educational outreach under bridge"
                    fill
                    sizes="(max-width: 1024px) 30vw, 15vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="col-span-9 col-start-3 -mt-8 overflow-hidden rounded-3xl border-4 border-cream shadow-soft">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/images/organization/elderly-care-gathering.jpg"
                    alt="Elderly care gathering outdoors in Ibadan"
                    fill
                    sizes="(max-width: 1024px) 75vw, 36vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="fade-right">
            <span className="eyebrow">Who We Are</span>
            <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] text-forest-deep sm:text-5xl">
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

            <ul className="mt-8 divide-y divide-forest-deep/10 border-y border-forest-deep/10">
              {highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-center gap-4 py-3.5 text-[0.98rem] font-medium text-ink"
                >
                  <span className="font-mono text-xs font-semibold text-orange">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <CTAButton href="/about" variant="dark" size="lg" withArrow>
                Learn About Us
              </CTAButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
