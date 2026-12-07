import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { ParallaxLayer } from "~/components/motion/ParallaxLayer";
import { Reveal } from "~/components/motion/Reveal";
import { BookNowButton } from "~/components/ui/BookNowButton";
import { buttonStyles } from "~/components/ui/button-styles";
import { SectionLink } from "~/components/ui/SectionLink";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import { formatDateRange, formatEgp } from "~/lib/format";
import type { HeroContentData, LeavingSoonTrip } from "~/types/tripit";

interface HeroSectionProps {
  hero?: HeroContentData;
  trips?: readonly LeavingSoonTrip[];
}

export function HeroSection({
  hero = DEFAULT_SITE_CONTENT.hero,
  trips = DEFAULT_SITE_CONTENT.leavingSoonTrips,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="bg-surface-base relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-28 pb-8 sm:pt-32 sm:pb-12"
    >
      <ParallaxLayer
        y={["0%", "14%"]}
        scale={[1.02, 1.1]}
        offset={["start start", "end start"]}
        className="inset-0"
      >
        <Image
          src={hero.media.src}
          alt={hero.media.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="from-surface-base/65 via-surface-base/40 to-surface-base absolute inset-0 bg-gradient-to-b" />
        <div className="from-surface-base/80 via-surface-base/35 absolute inset-0 bg-gradient-to-r to-transparent" />
      </ParallaxLayer>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal immediate y={28} duration={0.75}>
            <h1
              id="hero-heading"
              className="font-display text-ink-primary text-5xl leading-[0.98] font-extrabold tracking-[-0.035em] sm:text-6xl lg:text-[4.75rem]"
            >
              {hero.headingLine1}
              <br />
              {hero.headingLine2}
              <br />
              {hero.headingLine3}
            </h1>
          </Reveal>

          <Reveal
            immediate
            y={20}
            delay={0.14}
            duration={0.7}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <SectionLink
              targetId="request-trip"
              className={buttonStyles({ size: "lg", className: "group" })}
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </SectionLink>

            <BookNowButton trips={trips} label="Book & pay online" />

            <SectionLink
              targetId="past-trips"
              className="group text-ink-primary hover:text-brand-yellow focus-visible:ring-brand-yellow inline-flex items-center gap-2.5 rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:text-ink-inverse flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-sm transition-all duration-300">
                <Play
                  className="ml-0.5 h-3.5 w-3.5 fill-current"
                  aria-hidden="true"
                />
              </span>
              <span>{hero.secondaryCtaLabel}</span>
            </SectionLink>
          </Reveal>
        </div>

        <Reveal
          immediate
          y={24}
          delay={0.25}
          duration={0.75}
          className="mt-14 border-t border-white/15 pt-5 sm:mt-20"
        >
          <h2 className="text-ink-muted mb-3.5 font-mono text-[10px] font-medium tracking-[0.24em] uppercase">
            {hero.leavingSoonLabel}
          </h2>

          <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
            {trips.map((trip) => (
              <li
                key={trip.id}
                className="min-w-[260px] shrink-0 snap-start sm:min-w-0"
              >
                <SectionLink
                  targetId="destinations"
                  className="group bg-surface-elevated/80 ease-editorial hover:border-brand-yellow/50 hover:bg-surface-card/90 focus-visible:ring-brand-yellow flex h-full items-center gap-3.5 rounded-2xl border border-white/12 p-2.5 text-left backdrop-blur-md transition-[transform,background-color,border-color] duration-300 hover:-translate-y-[3px] focus-visible:ring-2 focus-visible:outline-none motion-reduce:hover:translate-y-0"
                >
                  <div className="bg-surface-card relative h-14 w-16 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={trip.image.src}
                      alt={trip.image.alt}
                      fill
                      sizes="64px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-ink-primary group-hover:text-brand-yellow truncate text-sm font-semibold transition-colors">
                      {trip.title}
                    </p>
                    <p className="text-ink-muted mt-0.5 text-xs">
                      {formatDateRange(trip.startDate, trip.endDate)}
                    </p>
                    <p className="text-ink-primary mt-1 text-xs font-semibold">
                      {formatEgp(trip.priceEgp)}{" "}
                      <span className="text-ink-subtle font-normal">
                        per student
                      </span>
                    </p>
                  </div>
                </SectionLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
