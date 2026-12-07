import { ArrowRight } from "lucide-react";
import { Reveal } from "~/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "~/components/motion/Stagger";
import { buttonStyles } from "~/components/ui/button-styles";
import { SectionEyebrow } from "~/components/ui/SectionEyebrow";
import { SectionLink } from "~/components/ui/SectionLink";
import { DEFAULT_SITE_CONTENT } from "~/lib/content";
import { padIndex } from "~/lib/format";
import type { HowItWorksCopyData, ProcessStep } from "~/types/tripit";

interface HowItWorksSectionProps {
  copy?: HowItWorksCopyData;
  steps?: readonly ProcessStep[];
}

export function HowItWorksSection({
  copy = DEFAULT_SITE_CONTENT.howItWorks,
  steps = DEFAULT_SITE_CONTENT.processSteps,
}: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-surface-base border-t border-white/10 py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionEyebrow index={4} label={copy.eyebrow} />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal delay={0.06} className="lg:sticky lg:top-28">
              <h2
                id="how-it-works-heading"
                className="font-display text-ink-primary text-4xl leading-[1.04] font-bold tracking-[-0.03em] sm:text-5xl"
              >
                {copy.headingLine1}
                <br />
                {copy.headingLine2}
              </h2>

              <p className="text-ink-muted mt-4 max-w-sm text-sm leading-relaxed sm:text-base">
                {copy.subtitle}
              </p>

              <div className="mt-7">
                <SectionLink
                  targetId="request-trip"
                  className={buttonStyles({ size: "lg", className: "group" })}
                >
                  <span>{copy.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </SectionLink>
              </div>
            </Reveal>
          </div>

          <StaggerGroup className="divide-y divide-white/10 border-t border-white/10 lg:col-span-7 lg:border-t-0">
            {steps.map((step, index) => (
              <StaggerItem
                key={`${step.title}-${index}`}
                className="group grid grid-cols-[3.5rem_1fr] gap-4 py-7 first:pt-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6 sm:py-9 lg:first:pt-0"
              >
                <span className="font-display text-brand-yellow text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl">
                  {padIndex(index + 1)}
                </span>
                <div>
                  <h3 className="font-display text-ink-primary group-hover:text-brand-yellow text-xl font-bold tracking-tight transition-colors sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="text-ink-muted mt-2 max-w-lg text-sm leading-relaxed sm:text-base">
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
