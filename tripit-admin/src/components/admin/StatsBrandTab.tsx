"use client";

import { useState, useTransition } from "react";
import { Check, Loader2, Save } from "lucide-react";
import { ImageUploadField } from "~/components/admin/ImageUploadField";
import { buttonStyles } from "~/components/ui/button-styles";
import type { SiteConfigData, SiteStatsData } from "~/types/tripit";

interface StatsBrandTabProps {
  initialStats: SiteStatsData;
  initialConfig: SiteConfigData;
  onNotify: (type: "success" | "error", message: string) => void;
}

export function StatsBrandTab({
  initialStats,
  initialConfig,
  onNotify,
}: StatsBrandTabProps) {
  const [stats, setStats] = useState<SiteStatsData>(initialStats);
  const [config, setConfig] = useState<SiteConfigData>(initialConfig);
  const [isSavingStats, startSavingStats] = useTransition();
  const [isSavingConfig, startSavingConfig] = useTransition();

  const saveKey = async (key: "stats" | "site_config", value: unknown) => {
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, value }),
    });
    const data = (await res.json()) as {
      ok: boolean;
      error?: string;
      revalidated?: boolean;
    };
    if (!res.ok || !data.ok) {
      throw new Error(data.error ?? "Failed to save changes.");
    }
    return data.revalidated;
  };

  const handleSaveStats = () => {
    startSavingStats(async () => {
      try {
        const revalidated = await saveKey("stats", stats);
        onNotify(
          "success",
          revalidated
            ? "Numbers saved & live website refreshed!"
            : "Numbers saved to Supabase!",
        );
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not save numbers.",
        );
      }
    });
  };

  const handleSaveConfig = () => {
    startSavingConfig(async () => {
      try {
        const revalidated = await saveKey("site_config", config);
        onNotify(
          "success",
          revalidated
            ? "Brand settings saved & live website refreshed!"
            : "Brand settings saved to Supabase!",
        );
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not save brand settings.",
        );
      }
    });
  };

  const statFields: { key: keyof SiteStatsData; label: string }[] = [
    { key: "students", label: "Students travelled" },
    { key: "trips", label: "Trips run" },
    { key: "schools", label: "Partner schools" },
    { key: "yearsOnTheRoad", label: "Years on the road" },
    { key: "photos", label: "Gallery photos count" },
    { key: "films", label: "Gallery films count" },
    { key: "foundedYear", label: "Founded year" },
  ];

  return (
    <div className="space-y-8">
      {/* Headline Numbers */}
      <section className="bg-surface-elevated rounded-3xl border border-white/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-brand-yellow font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
              01 · Headline Numbers
            </p>
            <h2 className="font-display text-ink-primary mt-1 text-2xl font-bold tracking-tight">
              Site-wide Counters & Stats
            </h2>
            <p className="text-ink-muted mt-1 text-sm">
              Update any number here and it automatically updates across every
              section on the public site.
            </p>
          </div>

          <button
            type="button"
            disabled={isSavingStats}
            onClick={handleSaveStats}
            className={buttonStyles({ size: "md" })}
          >
            {isSavingStats ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isSavingStats ? "Saving..." : "Save Numbers"}</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statFields.map((field) => (
            <div
              key={field.key}
              className="bg-surface-card rounded-2xl border border-white/10 p-4"
            >
              <label
                htmlFor={`stat-${field.key}`}
                className="text-ink-muted block font-mono text-[11px] tracking-[0.12em] uppercase"
              >
                {field.label}
              </label>
              <input
                id={`stat-${field.key}`}
                type="number"
                min={0}
                value={stats[field.key]}
                onChange={(e) =>
                  setStats((prev) => ({
                    ...prev,
                    [field.key]: Number(e.target.value) || 0,
                  }))
                }
                className="font-display text-brand-yellow mt-2 w-full bg-transparent text-3xl font-extrabold tabular-nums focus:outline-none"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Brand & Site Config */}
      <section className="bg-surface-elevated rounded-3xl border border-white/12 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <p className="text-brand-yellow font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
              02 · Brand & Identity
            </p>
            <h2 className="font-display text-ink-primary mt-1 text-2xl font-bold tracking-tight">
              Site Identity, Logo & Handles
            </h2>
          </div>

          <button
            type="button"
            disabled={isSavingConfig}
            onClick={handleSaveConfig}
            className={buttonStyles({ size: "md" })}
          >
            {isSavingConfig ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Check className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isSavingConfig ? "Saving..." : "Save Brand"}</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="text-ink-secondary mb-1.5 block text-xs font-medium">
              Brand Name
            </label>
            <input
              type="text"
              value={config.name}
              onChange={(e) => setConfig({ ...config, name: e.target.value })}
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="text-ink-secondary mb-1.5 block text-xs font-medium">
              Parent Company
            </label>
            <input
              type="text"
              value={config.parentCompany}
              onChange={(e) =>
                setConfig({ ...config, parentCompany: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="text-ink-secondary mb-1.5 block text-xs font-medium">
              Tagline
            </label>
            <input
              type="text"
              value={config.tagline}
              onChange={(e) =>
                setConfig({ ...config, tagline: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="text-ink-secondary mb-1.5 block text-xs font-medium">
              Instagram Handle
            </label>
            <input
              type="text"
              value={config.instagramHandle}
              onChange={(e) =>
                setConfig({ ...config, instagramHandle: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="text-ink-secondary mb-1.5 block text-xs font-medium">
              TikTok Handle
            </label>
            <input
              type="text"
              value={config.tiktokHandle}
              onChange={(e) =>
                setConfig({ ...config, tiktokHandle: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div>
            <label className="text-ink-secondary mb-1.5 block text-xs font-medium">
              SEO Page Title
            </label>
            <input
              type="text"
              value={config.title}
              onChange={(e) => setConfig({ ...config, title: e.target.value })}
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-ink-secondary mb-1.5 block text-xs font-medium">
              Site Meta Description
            </label>
            <textarea
              rows={3}
              value={config.description}
              onChange={(e) =>
                setConfig({ ...config, description: e.target.value })
              }
              className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <ImageUploadField
              label="Brand Logo"
              folder="logo"
              value={config.logo.src}
              alt={config.logo.alt}
              onChange={(src) =>
                setConfig({ ...config, logo: { ...config.logo, src } })
              }
              onAltChange={(alt) =>
                setConfig({ ...config, logo: { ...config.logo, alt } })
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
