import { cn } from "~/lib/cn";

interface SectionSkeletonProps {
  variant?: "hero" | "cards" | "editorial" | "gallery";
  className?: string;
}

/**
 * Reusable Suspense fallback skeleton matching Tripit's dark editorial surface
 * tokens so streamed sections appear smoothly without layout jumps.
 */
export function SectionSkeleton({
  variant = "editorial",
  className,
}: SectionSkeletonProps) {
  if (variant === "hero") {
    return (
      <section
        aria-busy="true"
        aria-label="Loading hero section"
        className={cn(
          "bg-surface-base relative flex min-h-[100svh] flex-col justify-end pt-28 pb-12",
          className,
        )}
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-4">
            <div className="bg-surface-card h-14 w-3/4 animate-pulse rounded-2xl" />
            <div className="bg-surface-card h-14 w-1/2 animate-pulse rounded-2xl" />
            <div className="mt-8 flex gap-3">
              <div className="bg-brand-yellow/25 h-12 w-40 animate-pulse rounded-full" />
              <div className="bg-surface-card h-12 w-36 animate-pulse rounded-full" />
            </div>
          </div>

          <div className="mt-20 border-t border-white/10 pt-5">
            <div className="bg-surface-card mb-4 h-3 w-28 animate-pulse rounded" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className="bg-surface-elevated h-20 animate-pulse rounded-2xl border border-white/10"
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "cards") {
    return (
      <section
        aria-busy="true"
        aria-label="Loading section"
        className={cn(
          "bg-surface-elevated border-y border-white/10 py-20 sm:py-28",
          className,
        )}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-card h-4 w-32 animate-pulse rounded-full" />
          <div className="bg-surface-card mt-5 h-12 w-72 animate-pulse rounded-2xl" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-surface-card aspect-[3/4] animate-pulse rounded-2xl border border-white/10"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (variant === "gallery") {
    return (
      <section
        aria-busy="true"
        aria-label="Loading gallery"
        className={cn(
          "bg-surface-base border-t border-white/10 py-20 sm:py-28",
          className,
        )}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-card h-4 w-32 animate-pulse rounded-full" />
          <div className="bg-surface-card mt-5 h-12 w-80 animate-pulse rounded-2xl" />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-surface-elevated aspect-[3/4] animate-pulse rounded-2xl border border-white/10"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-busy="true"
      aria-label="Loading section"
      className={cn(
        "bg-surface-base border-t border-white/10 py-20 sm:py-28",
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-card h-4 w-28 animate-pulse rounded-full" />
        <div className="bg-surface-card mt-5 h-12 w-2/3 animate-pulse rounded-2xl" />
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="bg-surface-elevated aspect-[3/2] animate-pulse rounded-3xl border border-white/10 lg:col-span-7" />
          <div className="space-y-4 lg:col-span-5">
            <div className="bg-surface-card h-6 w-full animate-pulse rounded-xl" />
            <div className="bg-surface-card h-6 w-5/6 animate-pulse rounded-xl" />
            <div className="bg-brand-yellow/20 mt-8 h-16 w-40 animate-pulse rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
