import Image from "next/image";
import { Play } from "lucide-react";
import { Reveal } from "~/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "~/components/motion/Stagger";
import { SectionEyebrow } from "~/components/ui/SectionEyebrow";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import type { AfterTheTripCopyData, AfterTripFeature } from "~/types/tripit";

interface AfterTheTripSectionProps {
  copy?: AfterTheTripCopyData;
  features?: readonly AfterTripFeature[];
}

export function AfterTheTripSection({
  copy = DEFAULT_SITE_CONTENT.afterTheTripCopy,
  features = DEFAULT_SITE_CONTENT.afterTripFeatures,
}: AfterTheTripSectionProps) {
  return (
    <section
      id="after-the-trip"
      aria-labelledby="after-the-trip-heading"
      className="bg-surface-base border-t border-white/10 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionEyebrow index={6} label={copy.eyebrow} />
          <h2
            id="after-the-trip-heading"
            className="font-display text-ink-primary mt-5 text-4xl leading-[1.06] font-bold tracking-[-0.03em] sm:text-5xl"
          >
            {copy.heading}
          </h2>
        </Reveal>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12">
          {features.map((feature) => (
            <StaggerItem key={feature.id}>
              <article className="group bg-surface-elevated ease-editorial relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-3xl border border-white/12 p-6 transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:hover:translate-y-0 sm:min-h-[400px] sm:p-8">
                <Image
                  src={feature.image.src}
                  alt={feature.image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="from-surface-base via-surface-base/55 to-surface-base/25 absolute inset-0 bg-gradient-to-t" />

                {feature.isVideo && (
                  <span
                    aria-hidden="true"
                    className="bg-surface-base/65 text-ink-primary group-hover:border-brand-yellow group-hover:bg-brand-yellow group-hover:text-ink-inverse absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 backdrop-blur-md transition-all duration-300"
                  >
                    <Play
                      className="ml-0.5 h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  </span>
                )}

                <div className="relative z-10">
                  <h3 className="font-display text-ink-primary text-2xl font-bold tracking-tight sm:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="text-ink-secondary mt-2 max-w-md text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  <p className="text-brand-yellow mt-4 border-t border-white/15 pt-3.5 text-xs font-medium">
                    {feature.meta}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
