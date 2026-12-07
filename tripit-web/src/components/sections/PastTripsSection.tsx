import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { CountUp } from "~/components/motion/CountUp";
import { Reveal } from "~/components/motion/Reveal";
import { buttonStyles } from "~/components/ui/button-styles";
import { ExternalLink } from "~/components/ui/ExternalLink";
import { SectionEyebrow } from "~/components/ui/SectionEyebrow";
import { SectionLink } from "~/components/ui/SectionLink";
import { env } from "~/env";
import { cn } from "~/lib/cn";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import type {
  GalleryItem,
  PastTripsCopyData,
  SiteStatsData,
  StatMetric,
} from "~/types/tripit";

const ASPECT_CLASS: Record<GalleryItem["aspect"], string> = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
};

function GalleryTile({ item }: { item: GalleryItem }) {
  return (
    <ExternalLink
      href={item.instagramUrl}
      className={cn(
        "group bg-surface-elevated ease-editorial focus-visible:ring-brand-yellow relative block w-full overflow-hidden rounded-2xl border border-white/10 transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:outline-none motion-reduce:hover:translate-y-0",
        ASPECT_CLASS[item.aspect],
      )}
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        fill
        sizes="(max-width: 1024px) 50vw, 25vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div className="from-surface-base/65 to-surface-base/20 absolute inset-0 bg-gradient-to-t via-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" />

      {item.badge && (
        <span className="bg-surface-base/70 text-ink-primary absolute bottom-3 left-3 rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-medium backdrop-blur-md">
          {item.badge}
        </span>
      )}

      {item.kind === "film" && (
        <>
          {item.duration && (
            <span className="bg-surface-base/75 text-ink-primary absolute top-3 right-3 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] font-medium backdrop-blur-md">
              {item.duration}
            </span>
          )}
          <span
            aria-hidden="true"
            className="bg-brand-yellow text-ink-inverse absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg shadow-black/40 transition-transform duration-300 group-hover:scale-110"
          >
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </>
      )}
    </ExternalLink>
  );
}

interface PastTripsSectionProps {
  copy?: PastTripsCopyData;
  stats?: SiteStatsData;
  items?: readonly GalleryItem[];
  instagramHandle?: string;
}

export function PastTripsSection({
  copy = DEFAULT_SITE_CONTENT.pastTripsCopy,
  stats = DEFAULT_SITE_CONTENT.stats,
  items = DEFAULT_SITE_CONTENT.galleryItems,
  instagramHandle = DEFAULT_SITE_CONTENT.siteConfig.instagramHandle,
}: PastTripsSectionProps) {
  const pastTripsStats: readonly StatMetric[] = [
    { id: "photos", value: stats.photos, label: "photos" },
    { id: "films", value: stats.films, label: "films" },
    { id: "trips", value: stats.trips, label: "trips" },
  ];

  const galleryColumns = ([1, 2, 3, 4] as const).map((column) => ({
    column,
    items: items.filter((item) => item.column === column),
  }));

  return (
    <section
      id="past-trips"
      aria-labelledby="past-trips-heading"
      className="bg-surface-base border-t border-white/10 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionEyebrow index={5} label={copy.eyebrow} />
        </Reveal>

        <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal delay={0.06}>
            <h2
              id="past-trips-heading"
              className="font-display text-ink-primary text-4xl leading-[1.03] font-bold tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
            >
              {copy.headingLine1}
              <br />
              {copy.headingLine2}
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="flex items-center gap-8 sm:gap-10">
              {pastTripsStats.map((stat) => (
                <div key={stat.id}>
                  <p className="font-display text-ink-primary text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">
                    <CountUp value={stat.value} />
                  </p>
                  <p className="text-ink-subtle mt-0.5 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative mt-12">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {galleryColumns.map(({ column, items: colItems }) => (
              <div
                key={column}
                className={cn(
                  "flex flex-col gap-3 sm:gap-4",
                  column % 2 === 0 && "lg:mt-8",
                )}
              >
                {colItems.map((item) => (
                  <GalleryTile key={item.id} item={item} />
                ))}
              </div>
            ))}
          </div>

          <div className="from-surface-base via-surface-base/85 pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t to-transparent" />

          <Reveal className="relative z-10 -mt-10 flex flex-col items-center text-center">
            <p className="text-ink-secondary text-sm font-medium">
              {copy.footerPrompt}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <ExternalLink
                href={env.NEXT_PUBLIC_INSTAGRAM_URL}
                className={buttonStyles({ className: "group" })}
              >
                <span>{copy.primaryCtaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ExternalLink>

              <SectionLink
                targetId="destinations"
                className={buttonStyles({ variant: "outline-light" })}
              >
                {copy.secondaryCtaLabel}
              </SectionLink>
            </div>

            <ExternalLink
              href={env.NEXT_PUBLIC_INSTAGRAM_URL}
              className="text-brand-yellow focus-visible:ring-brand-yellow mt-4 inline-flex items-center gap-1.5 rounded-sm text-xs font-medium transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:outline-none"
            >
              <span>Every film on Instagram {instagramHandle}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ExternalLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
