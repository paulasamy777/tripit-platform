import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

/** Dev-only stand-in so `npm run dev` works before .env.local exists. */
const WHATSAPP_PLACEHOLDER = "201000000000";

export const env = createEnv({
  server: {
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
    SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
    REVALIDATE_SECRET: z.string().min(8).optional(),
    // Paymob Egypt server-side credentials (never exposed to browser)
    PAYMOB_SECRET_KEY: z.string().min(1).optional(),
    PAYMOB_HMAC_SECRET: z.string().min(1).optional(),
    PAYMOB_INTEGRATION_ID: z.string().min(1).optional(),
  },

  client: {
    NEXT_PUBLIC_SITE_URL: z.string().url().default("https://tripit.eg"),
    NEXT_PUBLIC_WHATSAPP_NUMBER: z
      .string()
      .regex(
        /^\d{8,15}$/,
        "Required: digits only, international format, no '+' or spaces (e.g. 2010XXXXXXXX)",
      )
      .default(
        process.env.NODE_ENV === "development" ? WHATSAPP_PLACEHOLDER : "",
      ),
    NEXT_PUBLIC_INSTAGRAM_URL: z
      .string()
      .url()
      .default("https://www.instagram.com/tripit.eg/"),
    NEXT_PUBLIC_TIKTOK_URL: z
      .string()
      .url()
      .default("https://www.tiktok.com/@tripit.eg"),
    NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
    NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
    NEXT_PUBLIC_PAYMOB_PUBLIC_KEY: z.string().min(1).optional(),
  },

  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    REVALIDATE_SECRET: process.env.REVALIDATE_SECRET,
    PAYMOB_SECRET_KEY: process.env.PAYMOB_SECRET_KEY,
    PAYMOB_HMAC_SECRET: process.env.PAYMOB_HMAC_SECRET,
    PAYMOB_INTEGRATION_ID: process.env.PAYMOB_INTEGRATION_ID,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    NEXT_PUBLIC_INSTAGRAM_URL: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    NEXT_PUBLIC_TIKTOK_URL: process.env.NEXT_PUBLIC_TIKTOK_URL,
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_PAYMOB_PUBLIC_KEY: process.env.NEXT_PUBLIC_PAYMOB_PUBLIC_KEY,
  },

  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
