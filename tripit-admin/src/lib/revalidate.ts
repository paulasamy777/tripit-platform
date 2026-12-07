import { env } from "~/env";

/**
 * Notifies the standalone `tripit-web` app to invalidate its cached content
 * immediately after an admin edit. Fails softly if the public site isn't running.
 */
export async function triggerPublicSiteRevalidation(): Promise<boolean> {
  const baseUrl = env.NEXT_PUBLIC_PUBLIC_SITE_URL.replace(/\/+$/, "");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (env.REVALIDATE_SECRET) {
    headers["x-revalidate-secret"] = env.REVALIDATE_SECRET;
  }

  try {
    const res = await fetch(`${baseUrl}/api/revalidate`, {
      method: "POST",
      headers,
      signal: AbortSignal.timeout(4000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
