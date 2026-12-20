import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import SectionHeading from "@/components/SectionHeading";
import WebinarRegistration from "@/components/webinars/WebinarRegistration";
import {
  IconArrowRight,
  IconCalendar,
  IconCheck,
  IconClock,
  IconPlay,
  IconUsers,
  IconVideo,
} from "@/components/icons";
import { featuredWebinar, webinars } from "@/lib/webinars";
import { organization } from "@/lib/organization";

export const metadata: Metadata = {
  title: "Live Webinars",
  description: `Watch ${organization.name}'s community webinars on caring for older adults and vulnerable children, or register for upcoming live sessions.`,
};

export default function WebinarsPage() {
  const active = featuredWebinar;
  const isReplay = active?.status === "past" && Boolean(active.youtubeId);
  const pastWebinars = webinars.filter(
    (w) => w.slug !== active?.slug && w.status === "past"
  );

  return (
    <>
      <PageHero
        breadcrumb="Webinars"
        title={
          isReplay
            ? "Watch our community webinar & key takeaways"
            : "Community conversations that inspire practical care"
        }
        lede={
          isReplay
            ? "Missed the live session or want to revisit the discussion? Watch the full recording below and explore practical ways to support older adults."
            : "Join our live online sessions with researchers, caregivers, and community leaders. Register below to reserve your seat and add a day-of reminder to your calendar."
        }
      />

      {active ? (
        <section className="section-y relative overflow-hidden bg-cream">
          <SectionBackdrop variant="cream" />
          <div className="container-x relative z-10">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              {/* Left: Overview, Takeaways & Flyer */}
              <div className="space-y-8">
                <Reveal>
                  {isReplay ? (
                    <div className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-forest">
                      <IconPlay className="h-3.5 w-3.5 text-orange" />
                      {active.badge} &bull; On Demand
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full bg-red/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-red">
                      <span className="h-2 w-2 rounded-full bg-red animate-pulse" />
                      Upcoming {active.badge}
                    </div>
                  )}
                  <h2 className="mt-4 text-balance font-display text-3xl uppercase leading-[1.03] text-forest-deep sm:text-4xl">
                    {active.title}
                  </h2>
                </Reveal>

                <Reveal delay={0.05}>
                  <div className="grid gap-3 rounded-2xl border border-forest-deep/12 bg-white p-5 shadow-card sm:grid-cols-2">
                    <MetaItem
                      icon={<IconCalendar className="h-5 w-5 text-orange" />}
                      label={isReplay ? "Recorded On" : "Date"}
                      value={active.dateLabel}
                    />
                    <MetaItem
                      icon={<IconClock className="h-5 w-5 text-orange" />}
                      label="Time"
                      value={active.timeLabel}
                    />
                    <MetaItem
                      icon={<IconUsers className="h-5 w-5 text-orange" />}
                      label={active.speaker.role}
                      value={active.speaker.name}
                    />
                    <MetaItem
                      icon={<IconVideo className="h-5 w-5 text-orange" />}
                      label={isReplay ? "Format" : "Venue"}
                      value={isReplay ? "YouTube Recording" : active.venue}
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="space-y-4 text-[1.02rem] leading-relaxed text-ink-soft">
                    {active.description.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.15}>
                  <div className="rounded-3xl border border-forest-deep/10 bg-cream-deep p-7">
                    <h3 className="font-display text-2xl uppercase text-forest-deep">
                      {isReplay ? "What was covered" : "What we will cover"}
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {active.takeaways.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink-soft"
                        >
                          <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-forest text-lime">
                            <IconCheck className="h-3 w-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.2}>
                  <div className="overflow-hidden rounded-3xl border border-forest-deep/12 bg-white p-3 shadow-card">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream-deep">
                      <Image
                        src={active.posterImage.src}
                        alt={active.posterImage.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className="object-contain"
                        priority
                      />
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Right: Sticky Video Replay OR Registration Card */}
              <Reveal delay={0.1} className="lg:sticky lg:top-28">
                {isReplay && active.youtubeId ? (
                  <div
                    id="watch"
                    className="overflow-hidden rounded-3xl border border-forest-deep/15 bg-forest-deep text-cream shadow-soft"
                  >
                    <div className="relative aspect-video w-full bg-black">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${active.youtubeId}?rel=0`}
                        title={active.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>

                    <div className="p-7 sm:p-9">
                      <span className="eyebrow on-dark">Watch Recording</span>
                      <h3 className="mt-3 font-display text-2xl uppercase text-cream sm:text-3xl">
                        Full webinar session on demand
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-cream/80">
                        Share this session with family members, caregivers, and
                        community partners, or subscribe to our YouTube channel
                        for future talks and outreach stories.
                      </p>

                      <div className="mt-6 flex flex-wrap gap-3">
                        {active.youtubeUrl && (
                          <a
                            href={active.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-sm font-bold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-lime hover:text-forest-deep"
                          >
                            <IconPlay className="h-4 w-4" />
                            Watch on YouTube
                          </a>
                        )}
                        <a
                          href="https://www.youtube.com/@NuviaHaven"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-cream hover:text-forest-deep"
                        >
                          Subscribe @NuviaHaven
                        </a>
                      </div>

                      <div className="mt-7 border-t border-cream/15 pt-6">
                        <p className="font-mono text-xs uppercase tracking-wider text-lime">
                          Get involved
                        </p>
                        <p className="mt-2 text-sm text-cream/80">
                          Want to support our older people care or volunteer for
                          our next community session?
                        </p>
                        <Link
                          href="/contact"
                          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-lime underline-offset-4 hover:underline"
                        >
                          Contact Nuvia Haven <IconArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    id="register"
                    className="rounded-3xl border border-forest-deep/15 bg-white p-7 shadow-soft sm:p-9"
                  >
                    <span className="eyebrow">Free Registration</span>
                    <h3 className="mt-3 font-display text-2xl uppercase text-forest-deep sm:text-3xl">
                      Reserve your seat &amp; set a reminder
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                      Register below to unlock the Zoom link, Meeting ID, and
                      Passcode, and add the session to your Google Calendar so
                      you get reminded on the day.
                    </p>

                    <div className="mt-7">
                      <WebinarRegistration webinar={active} />
                    </div>
                  </div>
                )}
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {pastWebinars.length > 0 && (
        <section className="section-y bg-cream-deep">
          <div className="container-x">
            <SectionHeading
              eyebrow="Past Sessions"
              title="Previous community webinars"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {pastWebinars.map((item) => (
                <article
                  key={item.slug}
                  className="rounded-3xl border border-forest-deep/12 bg-white p-7 shadow-card"
                >
                  <p className="font-mono text-xs uppercase tracking-wider text-orange">
                    {item.dateLabel}
                  </p>
                  <h3 className="mt-2 font-display text-xl uppercase text-forest-deep">
                    {item.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{item.summary}</p>
                  {item.youtubeUrl && (
                    <a
                      href={item.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-orange hover:underline"
                    >
                      <IconPlay className="h-4 w-4" />
                      Watch on YouTube
                    </a>
                  )}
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
      <div className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-cream">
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
