"use client";

import { RefreshCw } from "lucide-react";

export default function AdminGlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#0a0a09] px-4 text-[#f7f7f5]">
        <div className="w-full max-w-md rounded-3xl border border-white/12 bg-[#151513] p-8 text-center">
          <h1 className="text-2xl font-bold">Tripit Admin Recovery</h1>
          <p className="mt-2 text-sm text-[#b8b8b0]">
            {error.message || "An unexpected error occurred."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#fedb00] px-5 py-2.5 text-sm font-semibold text-[#0a0a09]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Reload</span>
          </button>
        </div>
      </body>
    </html>
  );
}
