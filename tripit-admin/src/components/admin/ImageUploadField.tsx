"use client";

import { useRef, useState, useTransition, type ChangeEvent } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, Upload } from "lucide-react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  alt?: string;
  folder?: string;
  onChange: (newUrl: string) => void;
  onAltChange?: (newAlt: string) => void;
}

/**
 * Reusable image editor: displays a live preview, lets the admin upload a new
 * photo directly to Supabase Storage (/api/admin/upload) with pending state,
 * or paste any image path/URL.
 */
export function ImageUploadField({
  label,
  value,
  alt,
  folder = "site",
  onChange,
  onAltChange,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError(null);

    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("folder", folder);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        const payload = (await res.json()) as {
          ok: boolean;
          url?: string;
          error?: string;
        };

        if (!res.ok || !payload.ok || !payload.url) {
          setUploadError(payload.error ?? "Upload failed. Check Supabase Storage.");
          return;
        }

        onChange(payload.url);
      } catch (err) {
        setUploadError(
          err instanceof Error ? err.message : "Network error while uploading.",
        );
      } finally {
        if (inputRef.current) inputRef.current.value = "";
      }
    });
  };

  return (
    <div className="bg-surface-card/70 rounded-2xl border border-white/10 p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="bg-surface-base relative h-24 w-32 shrink-0 overflow-hidden rounded-xl border border-white/10">
          {value ? (
            <Image
              src={value}
              alt={alt || label}
              fill
              sizes="128px"
              className="object-cover"
            />
          ) : (
            <div className="text-ink-subtle flex h-full w-full items-center justify-center">
              <ImagePlus className="h-6 w-6" aria-hidden="true" />
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-ink-secondary font-mono text-[11px] font-medium tracking-[0.14em] uppercase">
              {label}
            </span>

            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleFileSelect}
              className="hidden"
            />

            <button
              type="button"
              disabled={isPending}
              onClick={() => inputRef.current?.click()}
              className="bg-brand-yellow/15 text-brand-yellow hover:bg-brand-yellow hover:text-ink-inverse inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-brand-yellow/35 px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upload new photo</span>
                </>
              )}
            </button>
          </div>

          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/images/... or https://...supabase.co/..."
            className="bg-surface-base text-ink-primary placeholder:text-ink-subtle focus:border-brand-yellow w-full rounded-xl border border-white/10 px-3 py-2 font-mono text-xs focus:outline-none"
          />

          {onAltChange && (
            <input
              type="text"
              value={alt ?? ""}
              onChange={(e) => onAltChange(e.target.value)}
              placeholder="Image alt description (for SEO & accessibility)"
              className="bg-surface-base text-ink-soft placeholder:text-ink-subtle focus:border-brand-yellow w-full rounded-xl border border-white/10 px-3 py-1.5 text-xs focus:outline-none"
            />
          )}

          {uploadError && (
            <p role="alert" className="text-xs text-red-400">
              {uploadError}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
