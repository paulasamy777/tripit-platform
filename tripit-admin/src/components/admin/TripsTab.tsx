"use client";

import { useState, useTransition } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { ImageUploadField } from "~/components/admin/ImageUploadField";
import { buttonStyles } from "~/components/ui/button-styles";

export interface AdminTripRow {
  id: string;
  title: string;
  start_date: string;
  end_date: string;
  price_egp: number;
  destination: string;
  image_src: string;
  image_alt: string;
  image_width: number;
  image_height: number;
  sort_order: number;
  is_active: boolean;
}

interface TripsTabProps {
  initialTrips: AdminTripRow[];
  onNotify: (type: "success" | "error", message: string) => void;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function TripsTab({ initialTrips, onNotify }: TripsTabProps) {
  const [trips, setTrips] = useState<AdminTripRow[]>(initialTrips);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAddTrip = () => {
    const idx = trips.length + 1;
    const newTrip: AdminTripRow = {
      id: `new-trip-${Date.now().toString(36)}`,
      title: `New Senior Trip ${idx}`,
      start_date: "2027-06-01",
      end_date: "2027-06-03",
      price_egp: 9500,
      destination: "Ain Sokhna",
      image_src: "/images/Tripit-Home_07_Trip_Sokhna_Yacht_Jump.jpg",
      image_alt: "Senior trip preview photo",
      image_width: 1200,
      image_height: 800,
      sort_order: idx,
      is_active: true,
    };
    setTrips((prev) => [...prev, newTrip]);
  };

  const updateLocal = (id: string, patch: Partial<AdminTripRow>) => {
    setTrips((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  };

  const handleSave = (trip: AdminTripRow) => {
    setBusyId(trip.id);
    startTransition(async () => {
      try {
        const cleanId = slugify(trip.id) || `trip-${Date.now()}`;
        const res = await fetch("/api/admin/trips", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...trip, id: cleanId }),
        });
        const payload = (await res.json()) as {
          ok: boolean;
          data?: AdminTripRow;
          error?: string;
        };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to save trip.");
        }
        if (payload.data) {
          setTrips((prev) =>
            prev.map((item) => (item.id === trip.id ? payload.data! : item)),
          );
        }
        onNotify("success", `Saved "${trip.title}" to Supabase!`);
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not save trip.",
        );
      } finally {
        setBusyId(null);
      }
    });
  };

  const handleDelete = (id: string, title: string) => {
    setBusyId(id);
    startTransition(async () => {
      try {
        const res = await fetch(
          `/api/admin/trips?id=${encodeURIComponent(id)}`,
          { method: "DELETE" },
        );
        const payload = (await res.json()) as { ok: boolean; error?: string };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to delete trip.");
        }
        setTrips((prev) => prev.filter((item) => item.id !== id));
        onNotify("success", `Deleted "${title}".`);
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not delete trip.",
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
            Leaving Soon Rail
          </p>
          <h2 className="font-display text-ink-primary mt-1 text-2xl font-bold tracking-tight">
            Upcoming Trips ({trips.length})
          </h2>
        </div>

        <button
          type="button"
          onClick={handleAddTrip}
          className={buttonStyles({ size: "md" })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add New Trip</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {trips.map((trip) => {
          const isBusy = isPending && busyId === trip.id;
          return (
            <div
              key={trip.id}
              className="bg-surface-elevated rounded-3xl border border-white/12 p-6"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Trip Title
                  </label>
                  <input
                    type="text"
                    value={trip.title}
                    onChange={(e) =>
                      updateLocal(trip.id, { title: e.target.value })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Destination
                  </label>
                  <input
                    type="text"
                    value={trip.destination}
                    onChange={(e) =>
                      updateLocal(trip.id, { destination: e.target.value })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Price per student (EGP)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={trip.price_egp}
                    onChange={(e) =>
                      updateLocal(trip.id, {
                        price_egp: Number(e.target.value) || 0,
                      })
                    }
                    className="bg-surface-card text-brand-yellow focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 font-mono text-sm font-semibold focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={trip.start_date}
                    onChange={(e) =>
                      updateLocal(trip.id, { start_date: e.target.value })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={trip.end_date}
                    onChange={(e) =>
                      updateLocal(trip.id, { end_date: e.target.value })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                  />
                </div>

                <div className="flex items-end gap-4">
                  <div className="flex-1">
                    <label className="text-ink-secondary mb-1 block text-xs font-medium">
                      Order
                    </label>
                    <input
                      type="number"
                      value={trip.sort_order}
                      onChange={(e) =>
                        updateLocal(trip.id, {
                          sort_order: Number(e.target.value) || 0,
                        })
                      }
                      className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <label className="text-ink-secondary mb-2 flex cursor-pointer items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={trip.is_active}
                      onChange={(e) =>
                        updateLocal(trip.id, { is_active: e.target.checked })
                      }
                      className="accent-brand-yellow h-4 w-4 rounded"
                    />
                    <span>Visible</span>
                  </label>
                </div>
              </div>

              <div className="mt-4">
                <ImageUploadField
                  label="Trip Thumbnail Photo"
                  folder="trips"
                  value={trip.image_src}
                  alt={trip.image_alt}
                  onChange={(image_src) => updateLocal(trip.id, { image_src })}
                  onAltChange={(image_alt) =>
                    updateLocal(trip.id, { image_alt })
                  }
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleDelete(trip.id, trip.title)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSave(trip)}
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
                  <span>{isBusy ? "Saving..." : "Save Trip"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
