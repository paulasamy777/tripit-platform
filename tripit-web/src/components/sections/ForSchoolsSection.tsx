import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ParallaxLayer } from "~/components/motion/ParallaxLayer";
import { Reveal } from "~/components/motion/Reveal";
import { buttonStyles } from "~/components/ui/button-styles";
import { SectionEyebrow } from "~/components/ui/SectionEyebrow";
import { SectionLink } from "~/components/ui/SectionLink";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import type { ForSchoolsContentData } from "~/types/tripit";

/** Two identical lists side by side → translating by -50% loops seamlessly. */
const MARQUEE_COPIES = [0, 1] as const;

interface ForSchoolsSectionProps {
  data?: ForSchoolsContentData;
  schoolsCount?: number;
  partnerSchools?: readonly string[];
}

export function ForSchoolsSection({
  data = DEFAULT_SITE_CONTENT.forSchools,
  schoolsCount = DEFAULT_SITE_CONTENT.stats.schools,
  partnerSchools = DEFAULT_SITE_CONTENT.partnerSchools,
}: ForSchoolsSectionProps) {
  return (
    <section
      id="for-schools"
      aria-labelledby="for-schools-heading"
      className="bg-surface-base relative overflow-hidden py-20 sm:py-28 lg:py-36"
    >
      <ParallaxLayer
        y={["-6%", "6%"]}
        offset={["start end", "end start"]}
        className="inset-x-0 -inset-y-12"
      >
        <Image
          src={data.media.src}
          alt={data.media.alt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="from-surface-base/85 via-surface-base/60 to-surface-base/90 absolute inset-0 bg-gradient-to-b" />
      </ParallaxLayer>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionEyebrow index={3} label={data.eyebrow} />
        </Reveal>

        <div className="mt-5 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <Reveal delay={0.08} className="lg:col-span-6">
            <h2
              id="for-schools-heading"
              className="font-display text-ink-primary text-4xl leading-[1.06] font-bold tracking-[-0.03em] sm:text-5xl"
            >
              <span className="text-brand-yellow">{schoolsCount}</span>{" "}
              {data.headingSuffix}
            </h2>

            <div className="mt-7">
              <SectionLink
                targetId="request-trip"
                className={buttonStyles({ size: "lg", className: "group" })}
              >
                <span>{data.ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </SectionLink>
            </div>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-5 lg:col-start-8">
            <p className="text-ink-secondary text-sm leading-relaxed sm:text-base">
              {data.description}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-20 sm:mt-28">
          <div className="bg-surface-base/75 relative overflow-hidden rounded-2xl border border-white/12 py-5 backdrop-blur-md">
            <div className="from-surface-base pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r to-transparent" />
            <div className="from-surface-base pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l to-transparent" />

            <div className="animate-tripit-marquee flex w-max items-center">
              {MARQUEE_COPIES.map((copy) => (
                <ul
                  key={copy}
                  // The duplicate exists only for the loop; hide it from screen readers.
                  aria-hidden={copy === 1 || undefined}
                  aria-label={copy === 0 ? "Partner schools" : undefined}
                  className="flex shrink-0 items-center"
                >
                  {partnerSchools.map((school) => (
                    <li
                      key={school}
                      className="flex items-center whitespace-nowrap"
                    >
                      <span className="font-display text-ink-primary px-6 text-lg font-bold tracking-tight sm:px-8 sm:text-2xl">
                        {school}
                      </span>
                      <span
                        aria-hidden="true"
                        className="bg-brand-yellow h-1.5 w-1.5 rounded-full"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
