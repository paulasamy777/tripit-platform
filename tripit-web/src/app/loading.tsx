import { SectionSkeleton } from "~/components/ui/SectionSkeleton";

export default function Loading() {
  return (
    <div className="bg-surface-base min-h-screen">
      <div className="fixed inset-x-0 top-0 z-40 h-20 border-b border-white/10 bg-surface-base/85 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-yellow/25 h-8 w-24 animate-pulse rounded-lg" />
          <div className="hidden items-center gap-3 md:flex">
            {[0, 1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="bg-surface-card h-8 w-20 animate-pulse rounded-full"
              />
            ))}
          </div>
          <div className="bg-brand-yellow/25 h-9 w-28 animate-pulse rounded-full" />
        </div>
      </div>

      <SectionSkeleton variant="hero" />
      <SectionSkeleton variant="editorial" />
    </div>
  );
}
