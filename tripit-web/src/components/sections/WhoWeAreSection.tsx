import Image from "next/image";
import { CountUp } from "~/components/motion/CountUp";
import { Reveal } from "~/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "~/components/motion/Stagger";
import { SectionEyebrow } from "~/components/ui/SectionEyebrow";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import type {
  SiteStatsData,
  StatMetric,
  WhoWeAreContentData,
} from "~/types/tripit";

interface WhoWeAreSectionProps {
  data?: WhoWeAreContentData;
  stats?: SiteStatsData;
}

export function WhoWeAreSection({
  data = DEFAULT_SITE_CONTENT.whoWeAre,
  stats = DEFAULT_SITE_CONTENT.stats,
}: WhoWeAreSectionProps) {
  const metricRow: readonly StatMetric[] = [
    { id: "years", value: stats.yearsOnTheRoad, label: "years on the road" },
    { id: "trips", value: stats.trips, label: "trips run" },
    { id: "schools", value: stats.schools, label: "partner schools" },
  ];

  return (
    <section
      id="who-we-are"
      aria-labelledby="who-we-are-heading"
      className="bg-surface-base py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionEyebrow index={1} label={data.eyebrow} />
        </Reveal>

        {/* Editorial Headline with Inline Photo Pills */}
        <Reveal delay={0.08}>
          <h2
            id="who-we-are-heading"
            className="font-display text-ink-primary mt-6 max-w-5xl text-3xl leading-[1.12] font-bold tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
          >
            <span>{data.headlinePart1} </span>
            <span className="relative mx-1 inline-block h-9 w-20 overflow-hidden rounded-full border border-white/15 align-middle sm:h-12 sm:w-28 lg:h-14 lg:w-36">
              <Image
                src={data.pills.crowd.src}
                alt={data.pills.crowd.alt}
                fill
                sizes="(max-width: 640px) 80px, 144px"
                className="object-cover"
              />
            </span>
            <span> {data.headlinePart2} </span>
            <span className="relative mx-1 inline-block h-9 w-20 overflow-hidden rounded-full border border-white/15 align-middle sm:h-12 sm:w-28 lg:h-14 lg:w-36">
              <Image
                src={data.pills.jetski.src}
                alt={data.pills.jetski.alt}
                fill
                sizes="(max-width: 640px) 80px, 144px"
                className="object-cover"
              />
            </span>
            <span> {data.headlinePart3}</span>
          </h2>
        </Reveal>

        {/* Photo + Story + Hero Metric */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="bg-surface-elevated relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 sm:aspect-[3/2]">
              <Image
                src={data.photo.src}
                alt={data.photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </Reveal>

          <Reveal
            delay={0.18}
            className="flex flex-col justify-between gap-10 lg:col-span-5 lg:py-2"
          >
            <p className="text-ink-soft text-base leading-relaxed sm:text-lg">
              {data.description}
            </p>

            <div>
              <p className="font-display text-brand-yellow text-6xl font-extrabold tracking-[-0.04em] tabular-nums sm:text-7xl">
                <CountUp value={stats.students} />
              </p>
              <p className="text-ink-secondary mt-2 text-sm font-medium">
                {data.heroStatLabel}
              </p>
            </div>
          </Reveal>
        </div>

        {/* 3-Column Metrics Row */}
        <StaggerGroup className="mt-12 grid grid-cols-1 divide-y divide-white/10 border-t border-white/10 pt-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:pt-10">
          {metricRow.map((stat, idx) => (
            <StaggerItem
              key={stat.id}
              className={
                idx === 0
                  ? "pb-6 sm:pr-8 sm:pb-0"
                  : idx === 1
                    ? "py-6 sm:px-8 sm:py-0"
                    : "pt-6 sm:pt-0 sm:pl-8"
              }
            >
              <p className="font-display text-ink-primary text-4xl font-bold tracking-[-0.03em] tabular-nums sm:text-5xl">
                <CountUp value={stat.value} />
              </p>
              <p className="text-ink-subtle mt-1.5 text-xs font-medium sm:text-sm">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
