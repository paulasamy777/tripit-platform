"use client";

import { useState, useTransition } from "react";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import { ImageUploadField } from "~/components/admin/ImageUploadField";
import { buttonStyles } from "~/components/ui/button-styles";

export interface AdminGalleryRow {
  id: string;
  column_num: number;
  kind: "photo" | "film";
  badge: string | null;
  duration: string | null;
  aspect: "portrait" | "landscape";
  instagram_url: string;
  image_src: string;
  image_alt: string;
  image_width: number;
  image_height: number;
  sort_order: number;
  is_active: boolean;
}

interface GalleryTabProps {
  initialItems: AdminGalleryRow[];
  onNotify: (type: "success" | "error", message: string) => void;
}

export function GalleryTab({ initialItems, onNotify }: GalleryTabProps) {
  const [items, setItems] = useState<AdminGalleryRow[]>(initialItems);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAdd = () => {
    const idx = items.length + 1;
    setItems((prev) => [
      ...prev,
      {
        id: `gal-${Date.now().toString(36)}`,
        column_num: ((idx - 1) % 4) + 1,
        kind: "photo",
        badge: "",
        duration: "",
        aspect: "landscape",
        instagram_url: "https://www.instagram.com/tripit.eg/",
        image_src: "/images/Tripit-Home_03_Gallery_Galala_Lookout_Group.jpg",
        image_alt: "Tripit gallery moment",
        image_width: 1080,
        image_height: 720,
        sort_order: idx,
        is_active: true,
      },
    ]);
  };

  const updateLocal = (id: string, patch: Partial<AdminGalleryRow>) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  };

  const handleSave = (item: AdminGalleryRow) => {
    setBusyId(item.id);
    startTransition(async () => {
      try {
        const res = await fetch("/api/admin/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item),
        });
        const payload = (await res.json()) as {
          ok: boolean;
          data?: AdminGalleryRow;
          error?: string;
        };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to save gallery item.");
        }
        if (payload.data) {
          setItems((prev) =>
            prev.map((cur) => (cur.id === item.id ? payload.data! : cur)),
          );
        }
        onNotify("success", "Gallery item saved to Supabase!");
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not save gallery item.",
        );
      } finally {
        setBusyId(null);
      }
    });
  };

  const handleDelete = (id: string) => {
    setBusyId(id);
    startTransition(async () => {
      try {
        const res = await fetch(
          `/api/admin/gallery?id=${encodeURIComponent(id)}`,
          { method: "DELETE" },
        );
        const payload = (await res.json()) as { ok: boolean; error?: string };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to delete gallery item.");
        }
        setItems((prev) => prev.filter((item) => item.id !== id));
        onNotify("success", "Gallery item removed.");
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not delete gallery item.",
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
            Past Trips · Camera Roll
          </p>
          <h2 className="font-display text-ink-primary mt-1 text-2xl font-bold tracking-tight">
            Gallery Photos & Films ({items.length})
          </h2>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={buttonStyles({ size: "md" })}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Photo / Film</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {items.map((item) => {
          const isBusy = isPending && busyId === item.id;
          return (
            <div
              key={item.id}
              className="bg-surface-elevated rounded-3xl border border-white/12 p-6"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Type
                  </label>
                  <select
                    value={item.kind}
                    onChange={(e) =>
                      updateLocal(item.id, {
                        kind: e.target.value === "film" ? "film" : "photo",
                      })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
                  >
                    <option value="photo">Photo</option>
                    <option value="film">Film (Play badge)</option>
                  </select>
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Column (1–4)
                  </label>
                  <select
                    value={item.column_num}
                    onChange={(e) =>
                      updateLocal(item.id, {
                        column_num: Number(e.target.value),
                      })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
                  >
                    <option value={1}>Column 1</option>
                    <option value={2}>Column 2</option>
                    <option value={3}>Column 3</option>
                    <option value={4}>Column 4</option>
                  </select>
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Aspect Ratio
                  </label>
                  <select
                    value={item.aspect}
                    onChange={(e) =>
                      updateLocal(item.id, {
                        aspect:
                          e.target.value === "portrait"
                            ? "portrait"
                            : "landscape",
                      })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
                  >
                    <option value="portrait">Portrait (3:4)</option>
                    <option value="landscape">Landscape (4:3)</option>
                  </select>
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Badge / Duration
                  </label>
                  {item.kind === "film" ? (
                    <input
                      type="text"
                      value={item.duration ?? ""}
                      placeholder="Film · 0:38"
                      onChange={(e) =>
                        updateLocal(item.id, { duration: e.target.value })
                      }
                      className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
                    />
                  ) : (
                    <input
                      type="text"
                      value={item.badge ?? ""}
                      placeholder="e.g. Ain Sokhna (optional)"
                      onChange={(e) =>
                        updateLocal(item.id, { badge: e.target.value })
                      }
                      className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
                    />
                  )}
                </div>

                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Instagram Post / Reel URL
                  </label>
                  <input
                    type="url"
                    value={item.instagram_url}
                    onChange={(e) =>
                      updateLocal(item.id, { instagram_url: e.target.value })
                    }
                    className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2 font-mono text-xs focus:outline-none"
                  />
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div className="w-20">
                    <label className="text-ink-secondary mb-1 block text-xs font-medium">
                      Order
                    </label>
                    <input
                      type="number"
                      value={item.sort_order}
                      onChange={(e) =>
                        updateLocal(item.id, {
                          sort_order: Number(e.target.value) || 0,
                        })
                      }
                      className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>
                  <label className="text-ink-secondary mb-2 flex cursor-pointer items-center gap-2 text-xs font-medium">
                    <input
                      type="checkbox"
                      checked={item.is_active}
                      onChange={(e) =>
                        updateLocal(item.id, { is_active: e.target.checked })
                      }
                      className="accent-brand-yellow h-4 w-4 rounded"
                    />
                    <span>Visible</span>
                  </label>
                </div>
              </div>

              <div className="mt-4">
                <ImageUploadField
                  label="Gallery Photo / Film Cover"
                  folder="gallery"
                  value={item.image_src}
                  alt={item.image_alt}
                  onChange={(image_src) => updateLocal(item.id, { image_src })}
                  onAltChange={(image_alt) =>
                    updateLocal(item.id, { image_alt })
                  }
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleDelete(item.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>

                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() => handleSave(item)}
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
                  <span>{isBusy ? "Saving..." : "Save Item"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
