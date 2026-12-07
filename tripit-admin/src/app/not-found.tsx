"use client";

import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { motion } from "motion/react";
import { buttonStyles } from "~/components/ui/button-styles";
import { EASE_EDITORIAL } from "~/lib/motion";

export default function AdminNotFound() {
  return (
    <main className="bg-surface-base text-ink-primary flex min-h-screen items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        className="max-w-md text-center"
      >
        <div className="bg-surface-elevated inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-1.5 font-mono text-[11px] uppercase">
          <Compass className="text-brand-yellow h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-brand-yellow">404</span>
          <span className="text-ink-muted">· Page not found</span>
        </div>
        <h1 className="font-display mt-5 text-4xl font-extrabold tracking-tight">
          Route not found.
        </h1>
        <p className="text-ink-soft mt-3 text-sm">
          This admin page does not exist. Return to the main Content Studio
          dashboard.
        </p>
        <Link href="/" className={buttonStyles({ size: "lg", className: "mt-7" })}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Admin Studio</span>
        </Link>
      </motion.div>
    </main>
  );
}
