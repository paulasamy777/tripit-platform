export default function AdminLoading() {
  return (
    <div className="bg-surface-base min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="bg-surface-elevated flex h-16 items-center justify-between rounded-2xl border border-white/10 px-6">
          <div className="bg-brand-yellow/25 h-7 w-28 animate-pulse rounded-lg" />
          <div className="bg-surface-card h-8 w-36 animate-pulse rounded-full" />
        </div>

        <div className="flex gap-2">
          {[0, 1, 2, 3, 4].map((idx) => (
            <div
              key={idx}
              className="bg-surface-elevated h-10 w-28 animate-pulse rounded-full border border-white/10"
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="bg-surface-elevated h-48 animate-pulse rounded-3xl border border-white/10"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
