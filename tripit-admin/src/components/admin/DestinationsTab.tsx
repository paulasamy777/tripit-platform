"use client";

import { useState, useTransition } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { ImageUploadField } from "~/components/admin/ImageUploadField";
import { buttonStyles } from "~/components/ui/button-styles";

export interface AdminDestinationRow {
  id: string;
  name: string;
  tagline: string;
  starting_price_egp: number;
  image_src: string;
  image_alt: string;
  image_width: number;
  image_height: number;
  sort_order: number;
  is_active: boolean;
}

interface DestinationsTabProps {
  initialDestinations: AdminDestinationRow[];
  onNotify: (type: "success" | "error", message: string) => void;
}

export function DestinationsTab({
  initialDestinations,
  onNotify,
}: DestinationsTabProps) {
  const [items, setItems] = useState<AdminDestinationRow[]>(initialDestinations);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAdd = () => {
    const idx = items.length + 1;
    setItems((prev) => [
      ...prev,
      {
        id: `destination-${Date.now().toString(36)}`,
        name: "New Destination",
        tagline: "Beach, sun, and unforgettable nights",
        starting_price_egp: 5000,
        image_src: "/images/Tripit-Home_05_Destination_Sokhna_Jetski.jpg",
        image_alt: "Destination preview photo",
        image_width: 1200,
        image_height: 1600,
        sort_order: idx,
        is_active: true,
      },
    ]);
  };

  const updateLocal = (id: string, patch: Partial<AdminDestinationRow>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  };

  const handleSave = (dest: AdminDestinationRow) => {
    setBusyId(dest.id);
    startTransition(async () => {
      try {
        const res = await fetch("/api/admin/destinations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(dest),
        });
        const payload = (await res.json()) as {
          ok: boolean;
          data?: AdminDestinationRow;
          error?: string;
        };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to save destination.");
        }
        if (payload.data) {
          setItems((prev) =>
            prev.map((item) => (item.id === dest.id ? payload.data! : item)),
          );
        }
        onNotify("success", `Saved "${dest.name}" to Supabase!`);
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not save destination.",
        );
      } finally {
        setBusyId(null);
      }
    });
  };

  const handleDelete = (id: string, name: string) => {
    setBusyId(id);
    startTransition(async () => {
      try {
        const res = await fetch(
          `/api/admin/destinations?id=${encodeURIComponent(id)}`,
          { method: "DELETE" },
        );
        const payload = (await res.json()) as { ok: boolean; error?: string };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to delete destination.");
        }
        setItems((prev) => prev.filter((item) => item.id !== id));
        onNotify("success", `Deleted "${name}".`);
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not delete destination.",
        );
      } finally {
        setBusyId(null);
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-brand-yellow font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
            Where The Class Goes
          </p>
          <h2 className="font-display text-ink-primary mt-1 text-2xl font-bold tracking-tight">
            Destinations ({items.length})
          </h2>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={buttonStyles({ size: "md" })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Destination</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {items.map((dest) => {
          const isBusy = isPending && busyId === dest.id;
          return (
            <div
              key={dest.id}
              className="bg-surface-elevated rounded-3xl border border-white/12 p-6"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Destination Name
                  </label>
                  <input
                    type="text"
                    value={dest.name}
                    onChange={(e) =>
                      updateLocal(dest.id, { name: e.target.value })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Starting Price (EGP)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={dest.starting_price_egp}
                    onChange={(e) =>
                      updateLocal(dest.id, {
                        starting_price_egp: Number(e.target.value) || 0,
                      })
                    }
                    className="bg-surface-card text-brand-yellow focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 font-mono text-sm font-semibold focus:outline-none"
                  />
                </div>

                <div className="flex items-end gap-4">
                  <div className="flex-1">
                    <label className="text-ink-secondary mb-1 block text-xs font-medium">
                      Order
                    </label>
                    <input
                      type="number"
                      value={dest.sort_order}
                      onChange={(e) =>
                        updateLocal(dest.id, {
                          sort_order: Number(e.target.value) || 0,
                        })
                      }
                      className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <label className="text-ink-secondary mb-2 flex cursor-pointer items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={dest.is_active}
                      onChange={(e) =>
                        updateLocal(dest.id, { is_active: e.target.checked })
                      }
                      className="accent-brand-yellow h-4 w-4 rounded"
                    />
                    <span>Visible</span>
                  </label>
                </div>

                <div className="md:col-span-3">
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Short Tagline
                  </label>
                  <input
                    type="text"
                    value={dest.tagline}
                    onChange={(e) =>
                      updateLocal(dest.id, { tagline: e.target.value })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <ImageUploadField
                  label="Destination Cover Photo"
                  folder="destinations"
                  value={dest.image_src}
                  alt={dest.image_alt}
                  onChange={(image_src) => updateLocal(dest.id, { image_src })}
                  onAltChange={(image_alt) =>
                    updateLocal(dest.id, { image_alt })
                  }
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleDelete(dest.id, dest.name)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSave(dest)}
                  className={buttonStyles({ size: "sm" })}
                >
                  {isBusy ? (
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{isBusy ? "Saving..." : "Save Destination"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
