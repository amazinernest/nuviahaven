import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionBackdrop from "@/components/SectionBackdrop";
import {
  IconArrowRight,
  IconCalendar,
  IconClock,
  IconPlay,
  IconUsers,
  IconVideo,
} from "@/components/icons";
import { buildGoogleCalendarUrl, featuredWebinar } from "@/lib/webinars";

export default function WebinarsSection() {
  if (!featuredWebinar) return null;

  const isReplay =
    featuredWebinar.status === "past" && Boolean(featuredWebinar.youtubeId);
  const googleCalUrl = buildGoogleCalendarUrl(featuredWebinar);

  return (
    <section id="webinars" className="section-y relative overflow-hidden bg-cream-deep">
      <SectionBackdrop variant="cream" />
      <div className="container-x relative z-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">
              {isReplay ? "Webinar Replay" : "Live Webinars"}
            </span>
            <h2 className="mt-4 text-balance font-display text-4xl uppercase leading-[1.02] text-forest-deep sm:text-5xl">
              {isReplay
                ? "Watch our recent community webinar"
                : "Join our upcoming live community webinar"}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              {isReplay
                ? "Missed the live session? Watch the full conversation on demand and explore practical ways to support older adults in our communities."
                : "Free online sessions bringing together experts, caregivers, and community members to support vulnerable children and older adults."}
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <Link
              href="/webinars"
              className="inline-flex items-center gap-2 rounded-full border border-forest-deep/25 bg-white/70 px-6 py-3 text-sm font-semibold text-forest-deep transition-colors hover:bg-forest-deep hover:text-cream"
            >
              {isReplay ? "Full details & takeaways" : "View webinar details"}{" "}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-forest-deep/15 bg-white shadow-soft">
            <div className="grid lg:grid-cols-[1.15fr_1fr]">
              <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
                <div>
                  {isReplay ? (
                    <div className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-forest">
                      <IconPlay className="h-3.5 w-3.5 text-orange" />
                      {featuredWebinar.badge} &bull; Watch on YouTube
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full bg-red/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-red">
                      <span className="h-2 w-2 rounded-full bg-red animate-pulse" />
                      {featuredWebinar.badge} &bull; Free on Zoom
                    </div>
                  )}

                  <h3 className="mt-5 text-balance font-display text-3xl uppercase leading-[1.05] text-forest-deep sm:text-4xl">
                    {featuredWebinar.title}
                  </h3>

                  <p className="mt-4 text-[1.02rem] leading-relaxed text-ink-soft">
                    {featuredWebinar.summary}
                  </p>

                  <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3">
                      <IconCalendar className="h-5 w-5 flex-none text-orange" />
                      <div>
                        <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
                          {isReplay ? "Recorded On" : "Date"}
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          {featuredWebinar.dateLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3">
                      <IconClock className="h-5 w-5 flex-none text-orange" />
                      <div>
                        <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
                          Time
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          {featuredWebinar.timeLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3">
                      <IconUsers className="h-5 w-5 flex-none text-orange" />
                      <div>
                        <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
                          Speaker
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          {featuredWebinar.speaker.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3">
                      <IconVideo className="h-5 w-5 flex-none text-orange" />
                      <div>
                        <div className="font-mono text-[0.65rem] uppercase tracking-wider text-ink-soft">
                          {isReplay ? "Format" : "Venue"}
                        </div>
                        <div className="text-sm font-semibold text-ink">
                          {isReplay ? "YouTube Recording" : featuredWebinar.venue}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {isReplay && featuredWebinar.youtubeUrl ? (
                    <>
                      <a
                        href={featuredWebinar.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-sm font-bold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep"
                      >
                        <IconPlay className="h-4 w-4" />
                        Watch Full Recording
                      </a>
                      <Link
                        href="/webinars"
                        className="inline-flex items-center gap-2 rounded-full border border-forest-deep/25 bg-white px-6 py-3.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-forest-deep hover:text-cream"
                      >
                        Session Takeaways
                        <IconArrowRight className="h-4 w-4" />
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/webinars#register"
                        className="inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-sm font-bold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep"
                      >
                        Register &amp; Set Reminder
                        <IconArrowRight className="h-4 w-4" />
                      </Link>

                      <a
                        href={googleCalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-forest-deep/25 bg-white px-6 py-3.5 text-sm font-semibold text-forest-deep transition-colors hover:bg-forest-deep hover:text-cream"
                      >
                        <IconCalendar className="h-4 w-4 text-orange" />
                        Add to Google Calendar
                      </a>
                    </>
                  )}
                </div>
              </div>

              <div className="relative flex flex-col items-center justify-center bg-forest p-6 sm:p-8 lg:p-10">
                {isReplay && featuredWebinar.youtubeId ? (
                  <div className="w-full space-y-4">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-cream/20 bg-forest-deep shadow-soft">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${featuredWebinar.youtubeId}?rel=0`}
                        title={featuredWebinar.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        className="h-full w-full border-0"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 px-1 text-xs text-cream/80">
                      <span className="font-mono uppercase tracking-wider text-lime">
                        Full Session Replay
                      </span>
                      <a
                        href={featuredWebinar.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-cream underline underline-offset-4 hover:text-lime"
                      >
                        Open on YouTube &rarr;
                      </a>
                    </div>
                  </div>
                ) : (
                  <Link
                    href="/webinars"
                    className="group relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-2xl border border-cream/20 shadow-soft transition-transform duration-500 hover:-translate-y-1"
                  >
                    <Image
                      src={featuredWebinar.posterImage.src}
                      alt={featuredWebinar.posterImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
