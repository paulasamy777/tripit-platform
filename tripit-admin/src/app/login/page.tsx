"use client";

import { useState, useTransition, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, Lock, Mail, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { buttonStyles } from "~/components/ui/button-styles";
import { EASE_EDITORIAL } from "~/lib/motion";
import { createSupabaseBrowserClient } from "~/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    startTransition(async () => {
      try {
        const supabase = createSupabaseBrowserClient();
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) {
          setErrorMessage(error.message);
          return;
        }

        router.push("/");
        router.refresh();
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Unable to sign in right now.",
        );
      }
    });
  };

  return (
    <main className="bg-surface-base text-ink-primary relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16">
      {/* Subtle signature yellow ambient glow */}
      <div
        aria-hidden="true"
        className="bg-brand-yellow/10 pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <Image
            src="/logo/Tripit-Logo-Yellow.png"
            alt="Tripit logo"
            width={503}
            height={536}
            priority
            className="h-10 w-auto"
          />
          <div className="bg-surface-elevated mt-5 inline-flex items-center gap-2 rounded-full border border-white/12 px-3.5 py-1 font-mono text-[10px] font-medium tracking-[0.22em] uppercase">
            <ShieldCheck
              className="text-brand-yellow h-3.5 w-3.5"
              aria-hidden="true"
            />
            <span className="text-ink-muted">Company Admin Studio</span>
          </div>
          <h1 className="font-display text-ink-primary mt-4 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
            Sign in to Tripit
          </h1>
          <p className="text-ink-soft mt-2 text-sm">
            Manage website photos, numbers, trips, and copy without touching
            code.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-surface-elevated rounded-3xl border border-white/12 p-6 shadow-2xl shadow-black/40 sm:p-8"
        >
          <div className="space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="text-ink-secondary mb-2 block font-mono text-[11px] font-medium tracking-[0.16em] uppercase"
              >
                Admin Email
              </label>
              <div className="relative">
                <Mail
                  className="text-ink-subtle pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@tripit.eg"
                  className="bg-surface-card text-ink-primary placeholder:text-ink-subtle focus:border-brand-yellow focus:ring-brand-yellow/30 w-full rounded-xl border border-white/12 py-3 pr-4 pl-10 text-sm transition-colors focus:ring-2 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="text-ink-secondary mb-2 block font-mono text-[11px] font-medium tracking-[0.16em] uppercase"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="text-ink-subtle pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="bg-surface-card text-ink-primary placeholder:text-ink-subtle focus:border-brand-yellow focus:ring-brand-yellow/30 w-full rounded-xl border border-white/12 py-3 pr-4 pl-10 text-sm transition-colors focus:ring-2 focus:outline-none"
                />
              </div>
            </div>

            {errorMessage && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-300"
              >
                {errorMessage}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className={buttonStyles({ size: "lg", className: "group w-full" })}
            >
              {isPending ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Enter Admin Studio</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>
          </div>
        </form>

        <p className="text-ink-subtle mt-6 text-center text-xs">
          Protected by Supabase Auth · Private MK Agency portal
        </p>
      </motion.div>
    </main>
  );
}
