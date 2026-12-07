"use client";

import { useEffect, useTransition } from "react";
import { AlertTriangle, Loader2, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { buttonStyles } from "~/components/ui/button-styles";
import { EASE_EDITORIAL } from "~/lib/motion";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminError({ error, reset }: ErrorProps) {
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    console.error("[Tripit Admin Error]", error);
  }, [error]);

  return (
    <main className="bg-surface-base text-ink-primary flex min-h-screen items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        className="bg-surface-elevated w-full max-w-md rounded-3xl border border-white/12 p-8 text-center"
      >
        <div className="bg-brand-yellow/15 text-brand-yellow mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-yellow/30">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="font-display mt-5 text-2xl font-bold">
          Admin Studio hit an error
        </h1>
        <p className="text-ink-soft mt-2 text-sm">
          {error.message || "Could not load your Supabase workspace data."}
        </p>
        <button
          type="button"
          disabled={isPending}
          onClick={() => startTransition(() => reset())}
          className={buttonStyles({ size: "lg", className: "mt-6" })}
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{isPending ? "Retrying..." : "Try again"}</span>
        </button>
      </motion.div>
    </main>
  );
}
