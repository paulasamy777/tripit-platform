"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { buttonStyles } from "~/components/ui/button-styles";
import { SITE_CONFIG } from "~/data/tripit";
import { EASE_EDITORIAL } from "~/lib/motion";

export default function NotFound() {
  return (
    <main className="bg-surface-base text-ink-primary relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-20">
      {/* Subtle brand glow */}
      <div
        aria-hidden="true"
        className="bg-brand-yellow/10 pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center"
      >
        <Link href="/" aria-label="Tripit home" className="mb-8">
          <Image
            src={SITE_CONFIG.logo.src}
            alt={SITE_CONFIG.logo.alt}
            width={SITE_CONFIG.logo.width}
            height={SITE_CONFIG.logo.height}
            priority
            className="h-10 w-auto transition-transform duration-300 hover:scale-105"
          />
        </Link>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
          className="bg-surface-elevated/90 inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-1.5 font-mono text-[11px] font-medium tracking-[0.22em] uppercase"
        >
          <Compass className="text-brand-yellow h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-brand-yellow">404</span>
          <span className="text-ink-subtle">·</span>
          <span className="text-ink-muted">Off the itinerary</span>
        </motion.div>

        <h1 className="font-display text-ink-primary mt-6 text-5xl leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-6xl">
          This route isn&rsquo;t
          <br />
          on the <span className="text-brand-yellow">map.</span>
        </h1>

        <p className="text-ink-soft mt-5 max-w-md text-sm leading-relaxed sm:text-base">
          The page you&rsquo;re looking for may have moved or never existed.
          Head back to the main site to explore upcoming senior trips and
          destinations.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link href="/" className={buttonStyles({ size: "lg", className: "group" })}>
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to Tripit</span>
          </Link>

          <Link
            href="/#destinations"
            className={buttonStyles({ variant: "outline-light", size: "lg" })}
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Explore destinations</span>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
