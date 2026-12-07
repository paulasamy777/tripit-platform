"use client";

import { useState, useTransition } from "react";
import { Loader2, Plus, Save, X } from "lucide-react";
import { ImageUploadField } from "~/components/admin/ImageUploadField";
import { buttonStyles } from "~/components/ui/button-styles";
import type {
  AfterTheTripCopyData,
  AfterTripFeature,
  DestinationsCopyData,
  FinalCtaCopyData,
  ForSchoolsContentData,
  HeroContentData,
  HowItWorksCopyData,
  PastTripsCopyData,
  ProcessStep,
  WhoWeAreContentData,
} from "~/types/tripit";

export interface SectionsBundle {
  hero: HeroContentData;
  whoWeAre: WhoWeAreContentData;
  destinationsCopy: DestinationsCopyData;
  forSchools: ForSchoolsContentData;
  partnerSchools: string[];
  howItWorks: HowItWorksCopyData;
  processSteps: ProcessStep[];
  pastTripsCopy: PastTripsCopyData;
  afterTheTripCopy: AfterTheTripCopyData;
  afterTripFeatures: AfterTripFeature[];
  finalCta: FinalCtaCopyData;
}

interface SectionsCopyTabProps {
  initial: SectionsBundle;
  onNotify: (type: "success" | "error", message: string) => void;
}

export function SectionsCopyTab({ initial, onNotify }: SectionsCopyTabProps) {
  const [hero, setHero] = useState(initial.hero);
  const [whoWeAre, setWhoWeAre] = useState(initial.whoWeAre);
  const [destinationsCopy, setDestinationsCopy] = useState(
    initial.destinationsCopy,
  );
  const [forSchools, setForSchools] = useState(initial.forSchools);
  const [partnerSchools, setPartnerSchools] = useState<string[]>(
    initial.partnerSchools,
  );
  const [newSchool, setNewSchool] = useState("");
  const [howItWorks, setHowItWorks] = useState(initial.howItWorks);
  const [processSteps, setProcessSteps] = useState<ProcessStep[]>(
    initial.processSteps,
  );
  const [pastTripsCopy, setPastTripsCopy] = useState(initial.pastTripsCopy);
  const [afterTheTripCopy, setAfterTheTripCopy] = useState(
    initial.afterTheTripCopy,
  );
  const [afterTripFeatures, setAfterTripFeatures] = useState<
    AfterTripFeature[]
  >(initial.afterTripFeatures);
  const [finalCta, setFinalCta] = useState(initial.finalCta);

  const [savingSection, setSavingSection] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const saveEntries = (
    sectionLabel: string,
    entries: { key: string; value: unknown }[],
  ) => {
    setSavingSection(sectionLabel);
    startTransition(async () => {
      try {
        for (const entry of entries) {
          const res = await fetch("/api/admin/content", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(entry),
          });
          const data = (await res.json()) as { ok: boolean; error?: string };
          if (!res.ok || !data.ok) {
            throw new Error(data.error ?? `Failed to save ${entry.key}`);
          }
        }
        onNotify("success", `${sectionLabel} saved & synced to live site!`);
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not save section.",
        );
      } finally {
        setSavingSection(null);
      }
    });
  };

  const renderSaveButton = (
    label: string,
    entries: { key: string; value: unknown }[],
  ) => {
    const busy = isPending && savingSection === label;
    return (
      <button
        type="button"
        disabled={busy}
        onClick={() => saveEntries(label, entries)}
        className={buttonStyles({ size: "sm" })}
      >
        {busy ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <Save className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{busy ? "Saving..." : `Save ${label}`}</span>
      </button>
    );
  };

  return (
    <div className="space-y-8">
      {/* 1. Hero Section */}
      <section className="bg-surface-elevated rounded-3xl border border-white/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-brand-yellow font-mono text-[11px] tracking-[0.2em] uppercase">
              Hero Section
            </p>
            <h2 className="font-display text-ink-primary mt-1 text-xl font-bold">
              Main Headline, Buttons & Background Photo
            </h2>
          </div>
          {renderSaveButton("Hero", [{ key: "hero", value: hero }])}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Headline Line 1
            </label>
            <input
              type="text"
              value={hero.headingLine1}
              onChange={(e) =>
                setHero({ ...hero, headingLine1: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Headline Line 2
            </label>
            <input
              type="text"
              value={hero.headingLine2}
              onChange={(e) =>
                setHero({ ...hero, headingLine2: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Headline Line 3
            </label>
            <input
              type="text"
              value={hero.headingLine3}
              onChange={(e) =>
                setHero({ ...hero, headingLine3: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Primary CTA Button
            </label>
            <input
              type="text"
              value={hero.primaryCtaLabel}
              onChange={(e) =>
                setHero({ ...hero, primaryCtaLabel: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Secondary CTA Button
            </label>
            <input
              type="text"
              value={hero.secondaryCtaLabel}
              onChange={(e) =>
                setHero({ ...hero, secondaryCtaLabel: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Rail Heading
            </label>
            <input
              type="text"
              value={hero.leavingSoonLabel}
              onChange={(e) =>
                setHero({ ...hero, leavingSoonLabel: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <ImageUploadField
            label="Hero Full-Screen Background Photo"
            folder="hero"
            value={hero.media.src}
            alt={hero.media.alt}
            onChange={(src) =>
              setHero({ ...hero, media: { ...hero.media, src } })
            }
            onAltChange={(alt) =>
              setHero({ ...hero, media: { ...hero.media, alt } })
            }
          />
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="bg-surface-elevated rounded-3xl border border-white/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-brand-yellow font-mono text-[11px] tracking-[0.2em] uppercase">
              01 · Who We Are
            </p>
            <h2 className="font-display text-ink-primary mt-1 text-xl font-bold">
              Editorial Headline, Story & Photos
            </h2>
          </div>
          {renderSaveButton("Who We Are", [
            { key: "who_we_are", value: whoWeAre },
          ])}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Headline Part 1
            </label>
            <input
              type="text"
              value={whoWeAre.headlinePart1}
              onChange={(e) =>
                setWhoWeAre({ ...whoWeAre, headlinePart1: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Headline Part 2
            </label>
            <input
              type="text"
              value={whoWeAre.headlinePart2}
              onChange={(e) =>
                setWhoWeAre({ ...whoWeAre, headlinePart2: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Headline Part 3
            </label>
            <input
              type="text"
              value={whoWeAre.headlinePart3}
              onChange={(e) =>
                setWhoWeAre({ ...whoWeAre, headlinePart3: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-ink-secondary mb-1 block text-xs">
              Story Paragraph
            </label>
            <textarea
              rows={3}
              value={whoWeAre.description}
              onChange={(e) =>
                setWhoWeAre({ ...whoWeAre, description: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Hero Stat Caption
            </label>
            <input
              type="text"
              value={whoWeAre.heroStatLabel}
              onChange={(e) =>
                setWhoWeAre({ ...whoWeAre, heroStatLabel: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 space-y-4">
          <ImageUploadField
            label="Main About Photo"
            folder="who-we-are"
            value={whoWeAre.photo.src}
            alt={whoWeAre.photo.alt}
            onChange={(src) =>
              setWhoWeAre({
                ...whoWeAre,
                photo: { ...whoWeAre.photo, src },
              })
            }
            onAltChange={(alt) =>
              setWhoWeAre({
                ...whoWeAre,
                photo: { ...whoWeAre.photo, alt },
              })
            }
          />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <ImageUploadField
              label="Inline Pill Photo 1 (Crowd)"
              folder="who-we-are"
              value={whoWeAre.pills.crowd.src}
              alt={whoWeAre.pills.crowd.alt}
              onChange={(src) =>
                setWhoWeAre({
                  ...whoWeAre,
                  pills: {
                    ...whoWeAre.pills,
                    crowd: { ...whoWeAre.pills.crowd, src },
                  },
                })
              }
            />
            <ImageUploadField
              label="Inline Pill Photo 2 (Jetski)"
              folder="who-we-are"
              value={whoWeAre.pills.jetski.src}
              alt={whoWeAre.pills.jetski.alt}
              onChange={(src) =>
                setWhoWeAre({
                  ...whoWeAre,
                  pills: {
                    ...whoWeAre.pills,
                    jetski: { ...whoWeAre.pills.jetski, src },
                  },
                })
              }
            />
          </div>
        </div>
      </section>

      {/* 3. For Schools & Partner Schools */}
      <section className="bg-surface-elevated rounded-3xl border border-white/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-brand-yellow font-mono text-[11px] tracking-[0.2em] uppercase">
              03 · For Schools
            </p>
            <h2 className="font-display text-ink-primary mt-1 text-xl font-bold">
              School Copy, Background & Partner Marquee
            </h2>
          </div>
          {renderSaveButton("For Schools", [
            { key: "for_schools", value: forSchools },
            { key: "partner_schools", value: partnerSchools },
          ])}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Heading Suffix (after school count)
            </label>
            <input
              type="text"
              value={forSchools.headingSuffix}
              onChange={(e) =>
                setForSchools({ ...forSchools, headingSuffix: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              CTA Button Label
            </label>
            <input
              type="text"
              value={forSchools.ctaLabel}
              onChange={(e) =>
                setForSchools({ ...forSchools, ctaLabel: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-ink-secondary mb-1 block text-xs">
              Description
            </label>
            <textarea
              rows={2}
              value={forSchools.description}
              onChange={(e) =>
                setForSchools({ ...forSchools, description: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <ImageUploadField
            label="For Schools Background Photo"
            folder="schools"
            value={forSchools.media.src}
            alt={forSchools.media.alt}
            onChange={(src) =>
              setForSchools({
                ...forSchools,
                media: { ...forSchools.media, src },
              })
            }
          />
        </div>

        <div className="mt-5">
          <label className="text-ink-secondary mb-2 block text-xs font-medium">
            Partner Schools Strip
          </label>
          <div className="flex flex-wrap gap-2">
            {partnerSchools.map((school, idx) => (
              <span
                key={`${school}-${idx}`}
                className="bg-surface-card text-ink-primary inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold"
              >
                {school}
                <button
                  type="button"
                  aria-label={`Remove ${school}`}
                  onClick={() =>
                    setPartnerSchools((prev) =>
                      prev.filter((_, i) => i !== idx),
                    )
                  }
                  className="text-ink-subtle hover:text-red-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="mt-3 flex max-w-sm gap-2">
            <input
              type="text"
              value={newSchool}
              onChange={(e) => setNewSchool(e.target.value)}
              placeholder="Add school name (e.g. NCBIS)"
              className="bg-surface-card text-ink-primary focus:border-brand-yellow flex-1 rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                const trimmed = newSchool.trim();
                if (!trimmed) return;
                setPartnerSchools((prev) => [...prev, trimmed]);
                setNewSchool("");
              }}
              className={buttonStyles({ variant: "outline-light", size: "sm" })}
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. How It Works & Steps */}
      <section className="bg-surface-elevated rounded-3xl border border-white/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-brand-yellow font-mono text-[11px] tracking-[0.2em] uppercase">
              04 · How It Works
            </p>
            <h2 className="font-display text-ink-primary mt-1 text-xl font-bold">
              Process Steps & Headings
            </h2>
          </div>
          {renderSaveButton("How It Works", [
            { key: "how_it_works", value: howItWorks },
            { key: "process_steps", value: processSteps },
          ])}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Heading Line 1
            </label>
            <input
              type="text"
              value={howItWorks.headingLine1}
              onChange={(e) =>
                setHowItWorks({ ...howItWorks, headingLine1: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Heading Line 2
            </label>
            <input
              type="text"
              value={howItWorks.headingLine2}
              onChange={(e) =>
                setHowItWorks({ ...howItWorks, headingLine2: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Subtitle
            </label>
            <input
              type="text"
              value={howItWorks.subtitle}
              onChange={(e) =>
                setHowItWorks({ ...howItWorks, subtitle: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {processSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-surface-card rounded-2xl border border-white/10 p-4"
            >
              <span className="text-brand-yellow font-mono text-xs font-bold">
                Step 0{idx + 1}
              </span>
              <input
                type="text"
                value={step.title}
                onChange={(e) =>
                  setProcessSteps((prev) =>
                    prev.map((s, i) =>
                      i === idx ? { ...s, title: e.target.value } : s,
                    ),
                  )
                }
                className="bg-surface-base text-ink-primary focus:border-brand-yellow mt-2 w-full rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold focus:outline-none"
              />
              <textarea
                rows={2}
                value={step.description}
                onChange={(e) =>
                  setProcessSteps((prev) =>
                    prev.map((s, i) =>
                      i === idx ? { ...s, description: e.target.value } : s,
                    ),
                  )
                }
                className="bg-surface-base text-ink-soft focus:border-brand-yellow mt-2 w-full rounded-xl border border-white/10 px-3 py-2 text-xs focus:outline-none"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 5. After The Trip & Other Headings */}
      <section className="bg-surface-elevated rounded-3xl border border-white/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-brand-yellow font-mono text-[11px] tracking-[0.2em] uppercase">
              05 · After The Trip & Final CTA
            </p>
            <h2 className="font-display text-ink-primary mt-1 text-xl font-bold">
              Feature Cards, Section Headings & Final Banner
            </h2>
          </div>
          {renderSaveButton("Remaining Sections", [
            { key: "destinations_copy", value: destinationsCopy },
            { key: "past_trips_copy", value: pastTripsCopy },
            { key: "after_the_trip_copy", value: afterTheTripCopy },
            { key: "after_trip_features", value: afterTripFeatures },
            { key: "final_cta", value: finalCta },
          ])}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Destinations Heading (Line 1 / Line 2)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={destinationsCopy.headingLine1}
                onChange={(e) =>
                  setDestinationsCopy({
                    ...destinationsCopy,
                    headingLine1: e.target.value,
                  })
                }
                className="bg-surface-card text-ink-primary focus:border-brand-yellow w-1/2 rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
              />
              <input
                type="text"
                value={destinationsCopy.headingLine2}
                onChange={(e) =>
                  setDestinationsCopy({
                    ...destinationsCopy,
                    headingLine2: e.target.value,
                  })
                }
                className="bg-surface-card text-ink-primary focus:border-brand-yellow w-1/2 rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Past Trips Heading (Line 1 / Line 2)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={pastTripsCopy.headingLine1}
                onChange={(e) =>
                  setPastTripsCopy({
                    ...pastTripsCopy,
                    headingLine1: e.target.value,
                  })
                }
                className="bg-surface-card text-ink-primary focus:border-brand-yellow w-1/2 rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
              />
              <input
                type="text"
                value={pastTripsCopy.headingLine2}
                onChange={(e) =>
                  setPastTripsCopy({
                    ...pastTripsCopy,
                    headingLine2: e.target.value,
                  })
                }
                className="bg-surface-card text-ink-primary focus:border-brand-yellow w-1/2 rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              After The Trip Heading
            </label>
            <input
              type="text"
              value={afterTheTripCopy.heading}
              onChange={(e) =>
                setAfterTheTripCopy({
                  ...afterTheTripCopy,
                  heading: e.target.value,
                })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="text-ink-secondary mb-1 block text-xs">
              Final Yellow Banner Heading (Line 1 / Line 2)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={finalCta.headingLine1}
                onChange={(e) =>
                  setFinalCta({ ...finalCta, headingLine1: e.target.value })
                }
                className="bg-surface-card text-ink-primary focus:border-brand-yellow w-1/2 rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
              />
              <input
                type="text"
                value={finalCta.headingLine2}
                onChange={(e) =>
                  setFinalCta({ ...finalCta, headingLine2: e.target.value })
                }
                className="bg-surface-card text-ink-primary focus:border-brand-yellow w-1/2 rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {afterTripFeatures.map((feature, idx) => (
            <div
              key={feature.id}
              className="bg-surface-card space-y-3 rounded-2xl border border-white/10 p-4"
            >
              <input
                type="text"
                value={feature.title}
                onChange={(e) =>
                  setAfterTripFeatures((prev) =>
                    prev.map((f, i) =>
                      i === idx ? { ...f, title: e.target.value } : f,
                    ),
                  )
                }
                className="bg-surface-base text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/10 px-3 py-2 text-sm font-bold focus:outline-none"
              />
              <textarea
                rows={2}
                value={feature.description}
                onChange={(e) =>
                  setAfterTripFeatures((prev) =>
                    prev.map((f, i) =>
                      i === idx ? { ...f, description: e.target.value } : f,
                    ),
                  )
                }
                className="bg-surface-base text-ink-soft focus:border-brand-yellow w-full rounded-xl border border-white/10 px-3 py-2 text-xs focus:outline-none"
              />
              <input
                type="text"
                value={feature.meta}
                onChange={(e) =>
                  setAfterTripFeatures((prev) =>
                    prev.map((f, i) =>
                      i === idx ? { ...f, meta: e.target.value } : f,
                    ),
                  )
                }
                className="bg-surface-base text-brand-yellow focus:border-brand-yellow w-full rounded-xl border border-white/10 px-3 py-2 text-xs focus:outline-none"
              />
              <ImageUploadField
                label={`${feature.title} Cover`}
                folder="after-trip"
                value={feature.image.src}
                alt={feature.image.alt}
                onChange={(src) =>
                  setAfterTripFeatures((prev) =>
                    prev.map((f, i) =>
                      i === idx ? { ...f, image: { ...f.image, src } } : f,
                    ),
                  )
                }
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
