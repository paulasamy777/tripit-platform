import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Reveal } from "~/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "~/components/motion/Stagger";
import { SectionEyebrow } from "~/components/ui/SectionEyebrow";
import { SectionLink } from "~/components/ui/SectionLink";
import { cn } from "~/lib/cn";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import { formatEgp, padIndex } from "~/lib/format";
import type { DestinationItem, DestinationsCopyData } from "~/types/tripit";

interface DestinationsSectionProps {
  copy?: DestinationsCopyData;
  destinations?: readonly DestinationItem[];
}

export function DestinationsSection({
  copy = DEFAULT_SITE_CONTENT.destinationsCopy,
  destinations = DEFAULT_SITE_CONTENT.destinations,
}: DestinationsSectionProps) {
  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="bg-surface-elevated border-y border-white/10 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionEyebrow index={2} label={copy.eyebrow} />
        </Reveal>

        <div className="mt-5 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <Reveal delay={0.06} className="lg:col-span-6">
            <h2
              id="destinations-heading"
              className="font-display text-ink-primary text-4xl leading-[1.04] font-bold tracking-[-0.03em] sm:text-5xl"
            >
              {copy.headingLine1}
              <br />
              {copy.headingLine2}
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:col-start-8">
            <p className="text-ink-muted text-sm leading-relaxed sm:text-base">
              {copy.description}
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {destinations.map((dest, index) => (
            <StaggerItem
              key={dest.id}
              // Alternate cards drop down on desktop for the editorial rhythm.
              className={cn(index % 2 === 1 && "lg:mt-14")}
            >
              <article className="group">
                <SectionLink
                  targetId="request-trip"
                  className="ease-editorial focus-visible:ring-brand-yellow focus-visible:ring-offset-surface-elevated block rounded-2xl transition-transform duration-300 hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:outline-none motion-reduce:hover:translate-y-0"
                >
                  <div className="bg-surface-base relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10">
                    <Image
                      src={dest.image.src}
                      alt={dest.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="from-surface-base/55 absolute inset-0 bg-gradient-to-t via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />
                    <span className="bg-surface-base/70 text-ink-primary absolute top-3 left-3 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-md">
                      {padIndex(index + 1)}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-ink-primary group-hover:text-brand-yellow text-2xl font-bold tracking-tight transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-ink-muted mt-1 text-xs sm:text-sm">
                      {dest.tagline}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                      <span className="text-ink-subtle">
                        from{" "}
                        <strong className="text-ink-primary font-semibold">
                          {formatEgp(dest.startingPriceEgp)}
                        </strong>
                      </span>
                      <span className="text-brand-yellow inline-flex items-center gap-1 font-semibold">
                        Trips
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </SectionLink>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
