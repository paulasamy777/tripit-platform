import { NextResponse } from "next/server";
import { env } from "~/env";
import { verifyPaymobTransactionHmac } from "~/lib/paymob";
import { getSupabasePublicClient } from "~/lib/supabase/server";

interface PaymobWebhookPayload {
  type?: string;
  obj?: {
    id?: number | string;
    pending?: boolean;
    amount_cents?: number;
    success?: boolean;
    is_auth?: boolean;
    is_capture?: boolean;
    is_standalone_payment?: boolean;
    is_voided?: boolean;
    is_refunded?: boolean;
    is_3d_secure?: boolean;
    integration_id?: number;
    has_parent_transaction?: boolean;
    created_at?: string;
    currency?: string;
    error_occured?: boolean;
    owner?: number;
    order?: {
      id?: number | string;
      merchant_order_id?: string | null;
    };
    source_data?: {
      pan?: string;
      sub_type?: string;
      type?: string;
    };
  };
}

/**
 * Paymob Server-to-Server Transaction Callback (Webhook).
 * Verifies SHA-512 HMAC before updating booking status in Supabase.
 */
export async function POST(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const receivedHmac = searchParams.get("hmac");

    const body = (await request.json().catch(() => null)) as
      | PaymobWebhookPayload
      | null;
    const obj = body?.obj;

    if (!obj) {
      return NextResponse.json(
        { ok: false, error: "Invalid Paymob webhook payload" },
        { status: 400 },
      );
    }

    if (env.PAYMOB_HMAC_SECRET) {
      const valid = verifyPaymobTransactionHmac(
        {
          amount_cents: obj.amount_cents,
          created_at: obj.created_at,
          currency: obj.currency,
          error_occured: obj.error_occured,
          has_parent_transaction: obj.has_parent_transaction,
          id: obj.id,
          integration_id: obj.integration_id,
          is_3d_secure: obj.is_3d_secure,
          is_auth: obj.is_auth,
          is_capture: obj.is_capture,
          is_refunded: obj.is_refunded,
          is_standalone_payment: obj.is_standalone_payment,
          is_voided: obj.is_voided,
          order: obj.order?.id,
          owner: obj.owner,
          pending: obj.pending,
          "source_data.pan": obj.source_data?.pan,
          "source_data.sub_type": obj.source_data?.sub_type,
          "source_data.type": obj.source_data?.type,
          success: obj.success,
        },
        receivedHmac,
      );

      if (!valid) {
        return NextResponse.json(
          { ok: false, error: "Invalid HMAC signature" },
          { status: 401 },
        );
      }
    }

    const supabase = getSupabasePublicClient();
    const bookingId = obj.order?.merchant_order_id;
    const paymobOrderId = obj.order?.id ? String(obj.order.id) : null;
    const paymobTxnId = obj.id ? String(obj.id) : null;
    const nextStatus = obj.success ? "paid" : "failed";

    if (supabase) {
      if (bookingId) {
        await supabase
          .from("bookings")
          .update({
            status: nextStatus,
            paymob_order_id: paymobOrderId,
            paymob_transaction_id: paymobTxnId,
          })
          .eq("id", bookingId);
      } else if (paymobOrderId) {
        await supabase
          .from("bookings")
          .update({
            status: nextStatus,
            paymob_transaction_id: paymobTxnId,
          })
          .eq("paymob_order_id", paymobOrderId);
      }
    }

    return NextResponse.json({ ok: true, status: nextStatus }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Webhook processing failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
