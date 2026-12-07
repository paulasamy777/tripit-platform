import { NextResponse } from "next/server";
import { z } from "zod";
import { env } from "~/env";
import { getSiteContent } from "~/lib/content";
import {
  buildUnifiedCheckoutUrl,
  computeBookingAmountEgp,
  createPaymobIntention,
  isPaymobConfigured,
} from "~/lib/paymob";
import { getSupabasePublicClient } from "~/lib/supabase/server";

const CreateBookingSchema = z.object({
  tripId: z.string().min(1),
  studentName: z.string().trim().min(2, "Enter your full name").max(120),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(8, "Enter a valid Egyptian phone number")
    .max(20),
  school: z.string().trim().min(2, "Enter your school name").max(120),
  studentsCount: z.coerce.number().int().min(1).max(200).default(1),
  paymentOption: z.enum(["full", "deposit"]),
});

export async function POST(request: Request) {
  try {
    if (!isPaymobConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Paymob is not configured yet. Add PAYMOB_SECRET_KEY, NEXT_PUBLIC_PAYMOB_PUBLIC_KEY, and PAYMOB_INTEGRATION_ID to tripit-web/.env.local.",
        },
        { status: 503 },
      );
    }

    const body: unknown = await request.json().catch(() => null);
    const parsed = CreateBookingSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue =
        parsed.error.issues[0]?.message ?? "Please check your booking details.";
      return NextResponse.json(
        { ok: false, error: firstIssue, issues: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const input = parsed.data;
    const siteContent = await getSiteContent();
    const trip = siteContent.leavingSoonTrips.find(
      (item) => item.id === input.tripId,
    );

    if (!trip) {
      return NextResponse.json(
        { ok: false, error: "Selected trip was not found." },
        { status: 404 },
      );
    }

    const amountEgp = computeBookingAmountEgp(
      trip.priceEgp,
      input.studentsCount,
      input.paymentOption,
    );

    let bookingId = crypto.randomUUID();
    const supabase = getSupabasePublicClient();

    if (supabase) {
      const { data: inserted, error: insertError } = await supabase
        .from("bookings")
        .insert({
          trip_id: trip.id,
          trip_title: trip.title,
          student_name: input.studentName,
          email: input.email,
          phone: input.phone,
          school: input.school,
          students_count: input.studentsCount,
          payment_option: input.paymentOption,
          unit_price_egp: trip.priceEgp,
          amount_egp: amountEgp,
          currency: "EGP",
          status: "pending",
        })
        .select("id")
        .single();

      if (insertError) {
        return NextResponse.json(
          {
            ok: false,
            error: `Could not create booking record (${insertError.message}). Make sure supabase/paymob_bookings.sql has been run.`,
          },
          { status: 500 },
        );
      }

      if (inserted?.id) {
        bookingId = String(inserted.id);
      }
    }

    const nameParts = input.studentName.split(/\s+/);
    const firstName = nameParts[0] || "Student";
    const lastName = nameParts.slice(1).join(" ") || "Tripit";

    const origin =
      request.headers.get("origin") ||
      env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");

    const intention = await createPaymobIntention({
      bookingId,
      tripTitle: trip.title,
      paymentOption: input.paymentOption,
      studentsCount: input.studentsCount,
      amountEgp,
      firstName,
      lastName,
      email: input.email,
      phone: input.phone,
      redirectionUrl: `${origin}/payment/result?bookingId=${encodeURIComponent(bookingId)}`,
      notificationUrl: `${origin}/api/payments/webhook`,
    });

    if (supabase) {
      await supabase
        .from("bookings")
        .update({
          paymob_intention_id: intention.id,
          paymob_order_id: intention.intention_order_id
            ? String(intention.intention_order_id)
            : null,
        })
        .eq("id", bookingId);
    }

    const checkoutUrl = buildUnifiedCheckoutUrl(intention.client_secret);

    return NextResponse.json(
      {
        ok: true,
        bookingId,
        amountEgp,
        checkoutUrl,
      },
      { status: 200 },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Payment initialization failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
