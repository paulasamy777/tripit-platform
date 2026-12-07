import crypto from "node:crypto";
import { env } from "~/env";

export const PAYMOB_BASE_URL = "https://accept.paymob.com";
export const DEPOSIT_RATIO = 0.25; // 25% deposit option

export type PaymentOption = "full" | "deposit";

export function isPaymobConfigured(): boolean {
  return Boolean(
    env.PAYMOB_SECRET_KEY &&
      env.NEXT_PUBLIC_PAYMOB_PUBLIC_KEY &&
      env.PAYMOB_INTEGRATION_ID,
  );
}

/**
 * Computes the exact payable amount in EGP (server-side source of truth).
 */
export function computeBookingAmountEgp(
  unitPriceEgp: number,
  studentsCount: number,
  paymentOption: PaymentOption,
): number {
  const totalFull = Math.max(0, Math.round(unitPriceEgp * studentsCount));
  if (paymentOption === "deposit") {
    return Math.max(1, Math.round(totalFull * DEPOSIT_RATIO));
  }
  return totalFull;
}

export function parseIntegrationIds(raw: string): number[] {
  return raw
    .split(",")
    .map((part) => Number(part.trim()))
    .filter((id) => Number.isInteger(id) && id > 0);
}

export interface CreateIntentionInput {
  bookingId: string;
  tripTitle: string;
  paymentOption: PaymentOption;
  studentsCount: number;
  amountEgp: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  redirectionUrl: string;
  notificationUrl: string;
}

export interface PaymobIntentionResponse {
  id: string;
  client_secret: string;
  intention_order_id?: number;
}

/**
 * Calls Paymob Egypt's Unified Intention API:
 * POST https://accept.paymob.com/v1/intention/
 */
export async function createPaymobIntention(
  input: CreateIntentionInput,
): Promise<PaymobIntentionResponse> {
  const secretKey = env.PAYMOB_SECRET_KEY;
  const integrationRaw = env.PAYMOB_INTEGRATION_ID;

  if (!secretKey || !integrationRaw) {
    throw new Error(
      "Paymob credentials are missing. Add PAYMOB_SECRET_KEY, NEXT_PUBLIC_PAYMOB_PUBLIC_KEY, and PAYMOB_INTEGRATION_ID to .env.local.",
    );
  }

  const paymentMethods = parseIntegrationIds(integrationRaw);
  if (paymentMethods.length === 0) {
    throw new Error(
      "PAYMOB_INTEGRATION_ID must be a numeric Integration ID from Paymob Dashboard -> Developers -> Payment Integrations.",
    );
  }

  const amountCents = Math.round(input.amountEgp * 100);
  const label =
    input.paymentOption === "deposit"
      ? `${input.tripTitle} (25% Deposit)`
      : `${input.tripTitle} (Full Payment)`;

  const response = await fetch(`${PAYMOB_BASE_URL}/v1/intention/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${secretKey}`,
    },
    body: JSON.stringify({
      amount: amountCents,
      currency: "EGP",
      payment_methods: paymentMethods,
      items: [
        {
          name: label,
          amount: amountCents,
          description: `Tripit booking for ${input.studentsCount} student(s)`,
          quantity: 1,
        },
      ],
      billing_data: {
        apartment: "NA",
        first_name: input.firstName,
        last_name: input.lastName || "Student",
        street: "NA",
        building: "NA",
        phone_number: input.phone,
        city: "Cairo",
        country: "EG",
        email: input.email,
        floor: "NA",
        state: "NA",
      },
      special_reference: input.bookingId,
      redirection_url: input.redirectionUrl,
      notification_url: input.notificationUrl,
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | (PaymobIntentionResponse & { detail?: string; message?: string })
    | null;

  if (!response.ok || !data?.client_secret) {
    const detail =
      data?.detail ??
      data?.message ??
      (data ? JSON.stringify(data) : `Paymob HTTP ${response.status}`);
    throw new Error(`Paymob Intention failed: ${detail}`);
  }

  return data;
}

export function buildUnifiedCheckoutUrl(clientSecret: string): string {
  const publicKey = env.NEXT_PUBLIC_PAYMOB_PUBLIC_KEY ?? "";
  const params = new URLSearchParams({
    publicKey,
    clientSecret,
  });
  return `${PAYMOB_BASE_URL}/unifiedcheckout/?${params.toString()}`;
}

/**
 * Verifies Paymob's SHA-512 HMAC signature for both POST webhook payloads
 * (nested `obj`) and GET redirect query parameters (flat key-value map).
 */
export function verifyPaymobTransactionHmac(
  fields: Record<string, string | number | boolean | null | undefined>,
  receivedHmac: string | null | undefined,
): boolean {
  const hmacSecret = env.PAYMOB_HMAC_SECRET;
  if (!hmacSecret || !receivedHmac) {
    return false;
  }

  const orderedKeys = [
    "amount_cents",
    "created_at",
    "currency",
    "error_occured",
    "has_parent_transaction",
    "id",
    "integration_id",
    "is_3d_secure",
    "is_auth",
    "is_capture",
    "is_refunded",
    "is_standalone_payment",
    "is_voided",
    "order",
    "owner",
    "pending",
    "source_data.pan",
    "source_data.sub_type",
    "source_data.type",
    "success",
  ] as const;

  const concatenated = orderedKeys
    .map((key) => {
      const value = fields[key];
      if (value === null || value === undefined) return "";
      return String(value);
    })
    .join("");

  const expected = crypto
    .createHmac("sha512", hmacSecret)
    .update(concatenated)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const receivedBuf = Buffer.from(receivedHmac.toLowerCase(), "utf8");
  if (expectedBuf.length !== receivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}
