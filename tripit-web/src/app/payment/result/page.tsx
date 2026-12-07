import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, XCircle } from "lucide-react";
import { buttonStyles } from "~/components/ui/button-styles";
import { SITE_CONFIG } from "~/data/tripit";
import { env } from "~/env";
import { formatEgp } from "~/lib/format";
import { verifyPaymobTransactionHmac } from "~/lib/paymob";
import { getSupabasePublicClient } from "~/lib/supabase/server";

export const dynamic = "force-dynamic";

interface PaymentResultPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getParam(
  params: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined {
  const value = params[key];
  return Array.isArray(value) ? value[0] : value;
}

interface BookingRecord {
  id: string;
  trip_title: string;
  student_name: string;
  school: string;
  students_count: number;
  payment_option: "full" | "deposit";
  amount_egp: number;
  status: "pending" | "paid" | "failed" | "cancelled";
  paymob_transaction_id: string | null;
}

export default async function PaymentResultPage({
  searchParams,
}: PaymentResultPageProps) {
  const params = await searchParams;
  const bookingId = getParam(params, "bookingId");
  const successParam = getParam(params, "success");
  const txnId = getParam(params, "id");
  const orderId = getParam(params, "order");
  const receivedHmac = getParam(params, "hmac");

  const supabase = getSupabasePublicClient();

  // Verify Paymob redirect HMAC so localhost testing also updates Supabase cleanly
  if (supabase && bookingId && successParam !== undefined) {
    const hmacValid = env.PAYMOB_HMAC_SECRET
      ? verifyPaymobTransactionHmac(
          {
            amount_cents: getParam(params, "amount_cents"),
            created_at: getParam(params, "created_at"),
            currency: getParam(params, "currency"),
            error_occured: getParam(params, "error_occured"),
            has_parent_transaction: getParam(params, "has_parent_transaction"),
            id: txnId,
            integration_id: getParam(params, "integration_id"),
            is_3d_secure: getParam(params, "is_3d_secure"),
            is_auth: getParam(params, "is_auth"),
            is_capture: getParam(params, "is_capture"),
            is_refunded: getParam(params, "is_refunded"),
            is_standalone_payment: getParam(params, "is_standalone_payment"),
            is_voided: getParam(params, "is_voided"),
            order: orderId,
            owner: getParam(params, "owner"),
            pending: getParam(params, "pending"),
            "source_data.pan": getParam(params, "source_data.pan"),
            "source_data.sub_type": getParam(params, "source_data.sub_type"),
            "source_data.type": getParam(params, "source_data.type"),
            success: successParam,
          },
          receivedHmac,
        )
      : true;

    if (hmacValid) {
      const nextStatus = successParam === "true" ? "paid" : "failed";
      await supabase
        .from("bookings")
        .update({
          status: nextStatus,
          paymob_transaction_id: txnId ?? null,
          paymob_order_id: orderId ?? null,
        })
        .eq("id", bookingId);
    }
  }

  let booking: BookingRecord | null = null;
  if (supabase && bookingId) {
    const { data } = await supabase
      .from("bookings")
      .select(
        "id, trip_title, student_name, school, students_count, payment_option, amount_egp, status, paymob_transaction_id",
      )
      .eq("id", bookingId)
      .maybeSingle();

    if (data) {
      booking = data as BookingRecord;
    }
  }

  const isPaid =
    booking?.status === "paid" || (!booking && successParam === "true");
  const isFailed =
    booking?.status === "failed" || (!booking && successParam === "false");

  return (
    <main className="bg-surface-base text-ink-primary flex min-h-screen items-center justify-center px-4 py-16">
      <div className="bg-surface-elevated w-full max-w-lg rounded-3xl border border-white/12 p-8 text-center sm:p-10">
        <Link href="/" className="mb-6 inline-block">
          <Image
            src={SITE_CONFIG.logo.src}
            alt={SITE_CONFIG.logo.alt}
            width={SITE_CONFIG.logo.width}
            height={SITE_CONFIG.logo.height}
            className="mx-auto h-9 w-auto"
          />
        </Link>

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/12 bg-white/5">
          {isPaid ? (
            <CheckCircle2
              className="text-brand-yellow h-8 w-8"
              aria-hidden="true"
            />
          ) : isFailed ? (
            <XCircle className="h-8 w-8 text-red-400" aria-hidden="true" />
          ) : (
            <Clock className="text-ink-muted h-8 w-8" aria-hidden="true" />
          )}
        </div>

        <p className="text-ink-muted mt-5 font-mono text-[11px] font-medium tracking-[0.22em] uppercase">
          {isPaid
            ? "Payment Confirmed"
            : isFailed
              ? "Payment Unsuccessful"
              : "Payment Pending"}
        </p>

        <h1 className="font-display text-ink-primary mt-2 text-3xl font-extrabold tracking-tight">
          {isPaid
            ? "You’re officially booked!"
            : isFailed
              ? "Payment didn’t go through."
              : "Waiting for confirmation"}
        </h1>

        <p className="text-ink-soft mt-2.5 text-sm leading-relaxed">
          {isPaid
            ? "Your Paymob payment was approved and your booking is saved with the Tripit team."
            : isFailed
              ? "No money was charged. You can go back and retry with another card."
              : "Your transaction is still being confirmed by Paymob."}
        </p>

        {booking && (
          <div className="bg-surface-card mt-6 space-y-2.5 rounded-2xl border border-white/10 p-5 text-left text-xs">
            <div className="flex justify-between">
              <span className="text-ink-muted">Trip</span>
              <span className="text-ink-primary font-semibold">
                {booking.trip_title}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Student</span>
              <span className="text-ink-primary">
                {booking.student_name} ({booking.school})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-muted">Payment Plan</span>
              <span className="text-brand-yellow font-semibold uppercase">
                {booking.payment_option === "deposit"
                  ? "25% Deposit"
                  : "Full Payment"}
              </span>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-2.5">
              <span className="text-ink-muted">Amount</span>
              <span className="font-display text-ink-primary text-base font-bold">
                {formatEgp(booking.amount_egp)}
              </span>
            </div>
            {(booking.paymob_transaction_id || txnId) && (
              <div className="flex justify-between">
                <span className="text-ink-muted">Paymob Txn ID</span>
                <span className="text-ink-soft font-mono">
                  #{booking.paymob_transaction_id ?? txnId}
                </span>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={buttonStyles({ size: "lg" })}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Tripit</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
