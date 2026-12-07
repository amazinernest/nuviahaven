import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WebinarRegistration from "@/components/webinars/WebinarRegistration";
import {
  IconCalendar,
  IconCheck,
  IconClock,
  IconUsers,
  IconVideo,
} from "@/components/icons";
import { featuredWebinar, webinars } from "@/lib/webinars";
import { organization } from "@/lib/organization";

export const metadata: Metadata = {
  title: "Live Webinars",
  description: `Join ${organization.name}'s live webinars on caring for older adults and vulnerable children. Register to receive Zoom access and calendar reminders.`,
};

export default function WebinarsPage() {
  const upcoming = featuredWebinar;
  const pastWebinars = webinars.filter(
    (w) => w.slug !== upcoming?.slug && w.status === "past"
  );

  return (
    <>
      <PageHero
        breadcrumb="Live Webinars"
        title="Community conversations that inspire practical care"
        lede="Join our live online sessions with researchers, caregivers, and community leaders. Register below to reserve your seat and add a day-of reminder to your calendar."
      />

      {upcoming ? (
        <section className="section-y bg-paper">
          <div className="container-x">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              {/* Left: Flyer, Overview & Takeaways */}
              <div className="space-y-8">
                <Reveal>
                  <div className="inline-flex items-center gap-2 rounded-full bg-clay/10 px-4 py-1.5 font-mono text-xs font-medium uppercase tracking-widest text-clay">
                    <span className="h-2 w-2 rounded-full bg-clay animate-pulse" />
                    Upcoming {upcoming.badge}
                  </div>
                  <h2 className="mt-4 text-balance font-display text-3xl text-ink sm:text-4xl">
                    {upcoming.title}
                  </h2>
                </Reveal>

                <Reveal delay={0.05}>
                  <div className="grid gap-3 rounded-2xl border border-paper-line bg-white p-5 shadow-card sm:grid-cols-2">
                    <MetaItem
                      icon={<IconCalendar className="h-5 w-5 text-clay" />}
                      label="Date"
                      value={upcoming.dateLabel}
                    />
                    <MetaItem
                      icon={<IconClock className="h-5 w-5 text-clay" />}
                      label="Time"
                      value={upcoming.timeLabel}
                    />
                    <MetaItem
                      icon={<IconUsers className="h-5 w-5 text-clay" />}
                      label={upcoming.speaker.role}
                      value={upcoming.speaker.name}
                    />
                    <MetaItem
                      icon={<IconVideo className="h-5 w-5 text-clay" />}
                      label="Venue"
                      value={upcoming.venue}
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="space-y-4 text-[1.02rem] leading-relaxed text-ink-soft">
                    {upcoming.description.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.15}>
                  <div className="rounded-3xl bg-paper-deep p-7">
                    <h3 className="font-display text-xl text-ink">
                      What we will cover
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {upcoming.takeaways.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink-soft"
                        >
                          <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-gold/30 text-forest">
                            <IconCheck className="h-3 w-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="overflow-hidden rounded-3xl border border-paper-line bg-white p-3 shadow-card">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-paper-deep">
                      <Image
                        src={upcoming.posterImage.src}
                        alt={upcoming.posterImage.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Right: Sticky Registration & Reminder Card */}
              <Reveal delay={0.1} className="lg:sticky lg:top-28">
                <div
                  id="register"
                  className="rounded-3xl border border-paper-line bg-white p-7 shadow-soft sm:p-9"
                >
                  <span className="eyebrow">Free Registration</span>
                  <h3 className="mt-3 font-display text-2xl text-ink sm:text-3xl">
                    Reserve your seat &amp; set a reminder
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    Register below to unlock the Zoom link, Meeting ID, and
                    Passcode, and add the session to your Google Calendar so you
                    get reminded on the day.
                  </p>

                  <div className="mt-7">
                    <WebinarRegistration webinar={upcoming} />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {pastWebinars.length > 0 && (
        <section className="section-y bg-paper-deep">
          <div className="container-x">
            <SectionHeading
              eyebrow="Past Sessions"
              title="Previous community webinars"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pastWebinars.map((item) => (
                <article
                  key={item.slug}
                  className="rounded-3xl bg-white p-7 shadow-card"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-clay">
                    {item.dateLabel}
                  </p>
                  <h3 className="mt-2 font-display text-xl text-ink">
                    {item.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{item.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function MetaItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-paper">
        {icon}
      </div>
      <div>
        <div className="font-mono text-[0.68rem] uppercase tracking-wider text-ink-soft">
          {label}
        </div>
        <div className="text-sm font-semibold text-ink">{value}</div>
      </div>
    </div>
  );
}
