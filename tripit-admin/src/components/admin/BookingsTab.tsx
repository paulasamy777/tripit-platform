"use client";

import { useState, useTransition } from "react";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Loader2,
  RefreshCw,
  Trash2,
  XCircle,
} from "lucide-react";
import { buttonStyles } from "~/components/ui/button-styles";
import { cn } from "~/lib/cn";

export interface AdminBookingRow {
  id: string;
  trip_id: string;
  trip_title: string;
  student_name: string;
  email: string;
  phone: string;
  school: string;
  students_count: number;
  payment_option: "full" | "deposit";
  unit_price_egp: number;
  amount_egp: number;
  currency: string;
  status: "pending" | "paid" | "failed" | "cancelled";
  paymob_intention_id: string | null;
  paymob_order_id: string | null;
  paymob_transaction_id: string | null;
  created_at: string;
}

interface BookingsTabProps {
  initialBookings: AdminBookingRow[];
  onNotify: (type: "success" | "error", message: string) => void;
}

function formatEgp(amount: number): string {
  return `EGP ${amount.toLocaleString("en-US")}`;
}

export function BookingsTab({ initialBookings, onNotify }: BookingsTabProps) {
  const [bookings, setBookings] = useState<AdminBookingRow[]>(initialBookings);
  const [filter, setFilter] = useState<"all" | "paid" | "pending" | "failed">(
    "all",
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isRefreshing, startRefreshing] = useTransition();
  const [isMutating, startMutating] = useTransition();

  const totalCollected = bookings
    .filter((b) => b.status === "paid")
    .reduce((sum, b) => sum + Number(b.amount_egp || 0), 0);
  const paidCount = bookings.filter((b) => b.status === "paid").length;
  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const failedCount = bookings.filter(
    (b) => b.status === "failed" || b.status === "cancelled",
  ).length;

  const filtered =
    filter === "all"
      ? bookings
      : bookings.filter((b) =>
          filter === "failed"
            ? b.status === "failed" || b.status === "cancelled"
            : b.status === filter,
        );

  const handleRefresh = () => {
    startRefreshing(async () => {
      try {
        const res = await fetch("/api/admin/bookings");
        const payload = (await res.json()) as {
          ok: boolean;
          data?: AdminBookingRow[];
          error?: string;
        };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to refresh bookings.");
        }
        setBookings(payload.data ?? []);
        onNotify("success", "Bookings synced from Supabase.");
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Could not load bookings.",
        );
      }
    });
  };

  const handleStatusChange = (
    id: string,
    status: AdminBookingRow["status"],
  ) => {
    setBusyId(id);
    startMutating(async () => {
      try {
        const res = await fetch("/api/admin/bookings", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id, status }),
        });
        const payload = (await res.json()) as {
          ok: boolean;
          data?: AdminBookingRow;
          error?: string;
        };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to update booking.");
        }
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status } : b)),
        );
        onNotify("success", `Booking marked as ${status}.`);
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Update failed.",
        );
      } finally {
        setBusyId(null);
      }
    });
  };

  const handleDelete = (id: string, name: string) => {
    setBusyId(id);
    startMutating(async () => {
      try {
        const res = await fetch(
          `/api/admin/bookings?id=${encodeURIComponent(id)}`,
          { method: "DELETE" },
        );
        const payload = (await res.json()) as { ok: boolean; error?: string };
        if (!res.ok || !payload.ok) {
          throw new Error(payload.error ?? "Failed to delete booking.");
        }
        setBookings((prev) => prev.filter((b) => b.id !== id));
        onNotify("success", `Removed booking for ${name}.`);
      } catch (err) {
        onNotify(
          "error",
          err instanceof Error ? err.message : "Delete failed.",
        );
      } finally {
        setBusyId(null);
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-brand-yellow font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
            Paymob Checkout Ledger
          </p>
          <h2 className="font-display text-ink-primary mt-1 text-2xl font-bold tracking-tight">
            Bookings & Payments ({bookings.length})
          </h2>
        </div>

        <button
          type="button"
          disabled={isRefreshing}
          onClick={handleRefresh}
          className={buttonStyles({ variant: "outline-light", size: "sm" })}
        >
          {isRefreshing ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{isRefreshing ? "Syncing..." : "Refresh"}</span>
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-surface-elevated rounded-2xl border border-white/12 p-5">
          <p className="text-ink-muted font-mono text-[10px] tracking-[0.16em] uppercase">
            Collected via Paymob
          </p>
          <p className="font-display text-brand-yellow mt-2 text-2xl font-extrabold tabular-nums">
            {formatEgp(totalCollected)}
          </p>
        </div>

        <div className="bg-surface-elevated rounded-2xl border border-white/12 p-5">
          <p className="text-ink-muted font-mono text-[10px] tracking-[0.16em] uppercase">
            Paid Bookings
          </p>
          <p className="font-display text-ink-primary mt-2 text-2xl font-extrabold tabular-nums">
            {paidCount}
          </p>
        </div>

        <div className="bg-surface-elevated rounded-2xl border border-white/12 p-5">
          <p className="text-ink-muted font-mono text-[10px] tracking-[0.16em] uppercase">
            Pending Checkout
          </p>
          <p className="font-display text-ink-primary mt-2 text-2xl font-extrabold tabular-nums">
            {pendingCount}
          </p>
        </div>

        <div className="bg-surface-elevated rounded-2xl border border-white/12 p-5">
          <p className="text-ink-muted font-mono text-[10px] tracking-[0.16em] uppercase">
            Failed / Cancelled
          </p>
          <p className="font-display text-ink-primary mt-2 text-2xl font-extrabold tabular-nums">
            {failedCount}
          </p>
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {(["all", "paid", "pending", "failed"] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            className={cn(
              "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition-colors",
              filter === status
                ? "bg-brand-yellow text-ink-inverse"
                : "bg-surface-elevated text-ink-soft border border-white/10 hover:text-ink-primary",
            )}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filtered.length === 0 ? (
        <div className="bg-surface-elevated rounded-3xl border border-white/12 p-12 text-center">
          <CreditCard
            className="text-ink-subtle mx-auto h-8 w-8"
            aria-hidden="true"
          />
          <p className="font-display text-ink-primary mt-3 text-lg font-bold">
            No bookings yet
          </p>
          <p className="text-ink-muted mt-1 text-sm">
            Completed and pending Paymob payments from the website will appear
            here automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((booking) => {
            const isBusy = isMutating && busyId === booking.id;
            return (
              <div
                key={booking.id}
                className="bg-surface-elevated rounded-3xl border border-white/12 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-ink-primary text-lg font-bold">
                        {booking.student_name}
                      </h3>
                      <span className="bg-surface-card text-ink-secondary rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] font-medium">
                        {booking.school}
                      </span>
                      <span className="bg-brand-yellow/15 text-brand-yellow rounded-full border border-brand-yellow/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase">
                        {booking.payment_option === "deposit"
                          ? "25% Deposit"
                          : "Full Payment"}
                      </span>
                    </div>

                    <p className="text-ink-soft text-sm">
                      {booking.trip_title} · {booking.students_count} student(s)
                    </p>

                    <p className="text-ink-muted font-mono text-xs">
                      {booking.email} · {booking.phone}
                      {booking.paymob_transaction_id &&
                        ` · Paymob #${booking.paymob_transaction_id}`}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <p className="font-display text-brand-yellow text-xl font-extrabold tabular-nums">
                      {formatEgp(booking.amount_egp)}
                    </p>

                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold capitalize",
                        booking.status === "paid" &&
                          "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
                        booking.status === "pending" &&
                          "bg-amber-500/15 text-amber-300 border border-amber-500/30",
                        (booking.status === "failed" ||
                          booking.status === "cancelled") &&
                          "bg-red-500/15 text-red-300 border border-red-500/30",
                      )}
                    >
                      {booking.status === "paid" ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : booking.status === "pending" ? (
                        <Clock className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      {booking.status}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="text-ink-subtle font-mono text-[11px]">
                    {new Date(booking.created_at).toLocaleString("en-EG")}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      disabled={isBusy}
                      value={booking.status}
                      onChange={(e) =>
                        handleStatusChange(
                          booking.id,
                          e.target.value as AdminBookingRow["status"],
                        )
                      }
                      className="bg-surface-card text-ink-primary rounded-full border border-white/12 px-3 py-1.5 text-xs focus:outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="failed">Failed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() =>
                        handleDelete(booking.id, booking.student_name)
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-500/20 disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
