"use client";

import { useEffect, useTransition } from "react";
import Link from "next/link";
import { AlertTriangle, Home, Loader2, RefreshCw } from "lucide-react";
import { motion } from "motion/react";
import { buttonStyles } from "~/components/ui/button-styles";
import { EASE_EDITORIAL } from "~/lib/motion";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    console.error("[Tripit Error Boundary]", error);
  }, [error]);

  const handleRetry = () => {
    startTransition(() => {
      reset();
    });
  };

  return (
    <main className="bg-surface-base text-ink-primary flex min-h-screen flex-col items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        className="bg-surface-elevated w-full max-w-lg rounded-3xl border border-white/12 p-8 text-center sm:p-10"
      >
        <div className="bg-brand-yellow/15 text-brand-yellow mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-yellow/30">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="text-ink-muted mt-6 font-mono text-[11px] font-medium tracking-[0.22em] uppercase">
          Something went wrong
        </p>

        <h1 className="font-display text-ink-primary mt-3 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          We hit a small detour.
        </h1>

        <p className="text-ink-soft mt-3 text-sm leading-relaxed sm:text-base">
          We couldn&rsquo;t load the latest trip details right now. Try
          refreshing the page and we&rsquo;ll get you right back on track.
        </p>

        {error.digest && (
          <p className="text-ink-subtle mt-4 font-mono text-[11px]">
            Ref: {error.digest}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            disabled={isPending}
            onClick={handleRetry}
            className={buttonStyles({ size: "lg" })}
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isPending ? "Retrying..." : "Try again"}</span>
          </button>

          <Link
            href="/"
            className={buttonStyles({ variant: "outline-light", size: "lg" })}
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
