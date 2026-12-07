"use client";

import { RefreshCw } from "lucide-react";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#0a0a09] px-4 text-[#f7f7f5] antialiased">
        <div className="w-full max-w-md rounded-3xl border border-white/12 bg-[#151513] p-8 text-center">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#9c9c95] uppercase">
            Tripit · System Recovery
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight">
            Unexpected error
          </h1>
          <p className="mt-3 text-sm text-[#b8b8b0]">
            {error.message || "Something went wrong while loading Tripit."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#fedb00] px-6 py-3 text-sm font-semibold text-[#0a0a09] transition-colors hover:bg-[#e5c500]"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>Reload page</span>
          </button>
        </div>
      </body>
    </html>
  );
}
