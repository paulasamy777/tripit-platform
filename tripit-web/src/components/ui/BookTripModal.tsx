"use client";

import { useState, useTransition, type FormEvent } from "react";
import {
  ArrowRight,
  CreditCard,
  Loader2,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { buttonStyles } from "~/components/ui/button-styles";
import { cn } from "~/lib/cn";
import { formatEgp } from "~/lib/format";
import { EASE_EDITORIAL } from "~/lib/motion";
import type { LeavingSoonTrip } from "~/types/tripit";

const DEPOSIT_RATIO = 0.25;

interface BookTripModalProps {
  open: boolean;
  onClose: () => void;
  trips: readonly LeavingSoonTrip[];
  initialTripId?: string;
}

export function BookTripModal({
  open,
  onClose,
  trips,
  initialTripId,
}: BookTripModalProps) {
  const [tripId, setTripId] = useState(initialTripId ?? trips[0]?.id ?? "");
  const [paymentOption, setPaymentOption] = useState<"deposit" | "full">(
    "deposit",
  );
  const [studentsCount, setStudentsCount] = useState(1);
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const selectedTrip = trips.find((t) => t.id === tripId) ?? trips[0];
  const fullTotal = selectedTrip ? selectedTrip.priceEgp * studentsCount : 0;
  const depositTotal = Math.round(fullTotal * DEPOSIT_RATIO);
  const payableNow = paymentOption === "deposit" ? depositTotal : fullTotal;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedTrip) return;
    setErrorMessage(null);

    startTransition(async () => {
      try {
        const res = await fetch("/api/payments/create-intention", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            tripId: selectedTrip.id,
            studentName,
            email,
            phone,
            school,
            studentsCount,
            paymentOption,
          }),
        });

        const payload = (await res.json()) as {
          ok: boolean;
          checkoutUrl?: string;
          error?: string;
        };

        if (!res.ok || !payload.ok || !payload.checkoutUrl) {
          setErrorMessage(
            payload.error ?? "Unable to start Paymob checkout right now.",
          );
          return;
        }

        window.location.href = payload.checkoutUrl;
      } catch (err) {
        setErrorMessage(
          err instanceof Error ? err.message : "Network error. Please retry.",
        );
      }
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-trip-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="bg-surface-base/80 fixed inset-0 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
            className="bg-surface-elevated relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/15 p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-brand-yellow font-mono text-[10px] font-medium tracking-[0.22em] uppercase">
                  Instant Booking · Paymob
                </p>
                <h2
                  id="book-trip-title"
                  className="font-display text-ink-primary mt-1.5 text-2xl font-extrabold tracking-tight"
                >
                  Reserve your spot
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close booking modal"
                onClick={onClose}
                className="text-ink-muted hover:text-ink-primary rounded-full border border-white/12 p-2 transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Trip selector */}
              <div>
                <label className="text-ink-secondary mb-1.5 block text-xs font-medium">
                  Choose trip
                </label>
                <select
                  value={selectedTrip?.id ?? ""}
                  onChange={(e) => setTripId(e.target.value)}
                  className="bg-surface-card text-ink-primary focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
                >
                  {trips.map((trip) => (
                    <option key={trip.id} value={trip.id}>
                      {trip.title} — {formatEgp(trip.priceEgp)} / student
                    </option>
                  ))}
                </select>
              </div>

              {/* Payment option toggle: Deposit vs Full */}
              <div>
                <span className="text-ink-secondary mb-1.5 block text-xs font-medium">
                  Payment option
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentOption("deposit")}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-3.5 text-left transition-all",
                      paymentOption === "deposit"
                        ? "border-brand-yellow bg-brand-yellow/10"
                        : "bg-surface-card border-white/12 hover:border-white/25",
                    )}
                  >
                    <p className="font-display text-ink-primary text-sm font-bold">
                      25% Deposit
                    </p>
                    <p className="text-brand-yellow mt-0.5 font-mono text-xs font-semibold">
                      {formatEgp(depositTotal)}
                    </p>
                    <p className="text-ink-subtle mt-1 text-[11px]">
                      Lock your seat now
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentOption("full")}
                    className={cn(
                      "cursor-pointer rounded-2xl border p-3.5 text-left transition-all",
                      paymentOption === "full"
                        ? "border-brand-yellow bg-brand-yellow/10"
                        : "bg-surface-card border-white/12 hover:border-white/25",
                    )}
                  >
                    <p className="font-display text-ink-primary text-sm font-bold">
                      Full Payment
                    </p>
                    <p className="text-brand-yellow mt-0.5 font-mono text-xs font-semibold">
                      {formatEgp(fullTotal)}
                    </p>
                    <p className="text-ink-subtle mt-1 text-[11px]">
                      Pay once, all set
                    </p>
                  </button>
                </div>
              </div>

              {/* Student details */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Ahmed Mohamed"
                    className="bg-surface-card text-ink-primary placeholder:text-ink-subtle focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    School
                  </label>
                  <input
                    type="text"
                    required
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    placeholder="e.g. CES, MES, HAYAH"
                    className="bg-surface-card text-ink-primary placeholder:text-ink-subtle focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@email.com"
                    className="bg-surface-card text-ink-primary placeholder:text-ink-subtle focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-ink-secondary mb-1 block text-xs font-medium">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+2010XXXXXXXX"
                    className="bg-surface-card text-ink-primary placeholder:text-ink-subtle focus:border-brand-yellow w-full rounded-xl border border-white/12 px-3.5 py-2.5 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-ink-secondary mb-1 block text-xs font-medium">
                  Number of students
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={studentsCount}
                  onChange={(e) =>
                    setStudentsCount(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="bg-surface-card text-ink-primary focus:border-brand-yellow w-28 rounded-xl border border-white/12 px-3.5 py-2 text-sm focus:outline-none"
                />
              </div>

              {/* Summary box */}
              <div className="bg-surface-card flex items-center justify-between rounded-2xl border border-white/10 px-4 py-3">
                <div>
                  <p className="text-ink-muted text-xs">Due today via Paymob</p>
                  <p className="font-display text-brand-yellow text-xl font-extrabold tabular-nums">
                    {formatEgp(payableNow)}
                  </p>
                </div>
                <span className="text-ink-subtle inline-flex items-center gap-1.5 text-[11px]">
                  <ShieldCheck className="text-brand-yellow h-4 w-4" />
                  Secured by Paymob
                </span>
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                >
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className={buttonStyles({ size: "lg", className: "group w-full" })}
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Redirecting to Paymob...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                    <span>Pay {formatEgp(payableNow)} with Paymob</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
