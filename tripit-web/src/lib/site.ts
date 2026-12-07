import { env } from "~/env";

/** Canonical origin without a trailing slash. */
export const SITE_URL = env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Builds a wa.me deep link with a pre-filled message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_GENERAL_MESSAGE =
  "Hi Tripit! We'd like to plan our senior trip.";
