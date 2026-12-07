import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import {
  IconArrowRight,
  IconCalendar,
  IconClock,
  IconUsers,
  IconVideo,
} from "@/components/icons";
import { buildGoogleCalendarUrl, featuredWebinar } from "@/lib/webinars";

export default function WebinarsSection() {
  if (!featuredWebinar) return null;

  const googleCalUrl = buildGoogleCalendarUrl(featuredWebinar);

  return (
    <section id="webinars" className="section-y bg-paper">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Live Webinars"
              title="Join our upcoming live community webinar"
              lede="Free online sessions bringing together experts, caregivers, and community members to support vulnerable children and older adults."
            />
          </Reveal>
          <Reveal delay={0.15}>
            <Link
              href="/webinars"
              className="mb-2 inline-flex items-center gap-2 font-semibold text-ink underline-offset-4 hover:text-clay hover:underline lg:mb-9"
            >
              View webinar details <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-paper-line bg-white shadow-soft">
            <div className="grid lg:grid-cols-[1.25fr_0.9fr]">
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-clay/10 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-clay">
                    <span className="h-2 w-2 rounded-full bg-clay animate-pulse" />
                    {featuredWebinar.badge} • Free on Zoom
                  </div>

                  <h3 className="mt-5 text-balance font-display text-2xl text-ink sm:text-3xl lg:text-[2.1rem]">
                    {featuredWebinar.title}
                  </h3>

                  <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
                    {featuredWebinar.summary}
                  </p>

                  <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3">
                      <IconCalendar className="h-5 w-5 flex-none text-clay" />
                      <div>
                        <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
                          Date
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          {featuredWebinar.dateLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3">
                      <IconClock className="h-5 w-5 flex-none text-clay" />
                      <div>
                        <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
                          Time
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          {featuredWebinar.timeLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3">
                      <IconUsers className="h-5 w-5 flex-none text-clay" />
                      <div>
                        <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
                          Speaker
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          {featuredWebinar.speaker.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-paper px-4 py-3">
                      <IconVideo className="h-5 w-5 flex-none text-clay" />
                      <div>
                        <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
                          Venue
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          {featuredWebinar.venue}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/webinars#register"
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-12px_rgba(228,163,53,0.75)]"
                  >
                    Register &amp; Set Reminder
                    <IconArrowRight className="h-4 w-4" />
                  </Link>

                  <a
                    href={googleCalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper-deep"
                  >
                    <IconCalendar className="h-4 w-4 text-clay" />
                    Add to Google Calendar
                  </a>
                </div>
              </div>

              <div className="relative flex items-center justify-center bg-paper-deep p-6 sm:p-8">
                <Link
                  href="/webinars"
                  className="group relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-2xl shadow-card transition-transform duration-500 hover:-translate-y-1"
                >
                  <Image
                    src={featuredWebinar.posterImage.src}
                    alt={featuredWebinar.posterImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
