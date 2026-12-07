import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { env } from "~/env";
import { CONTENT_CACHE_TAG } from "~/lib/content";

/**
 * On-demand cache invalidation endpoint called by the standalone `tripit-admin`
 * app after saving changes to Supabase, so updates appear immediately.
 */
export async function POST(request: Request) {
  const configuredSecret = env.REVALIDATE_SECRET;
  const providedSecret = request.headers.get("x-revalidate-secret");

  if (configuredSecret && providedSecret !== configuredSecret) {
    return NextResponse.json(
      { ok: false, error: "Invalid revalidation secret" },
      { status: 401 },
    );
  }

  revalidateTag(CONTENT_CACHE_TAG);
  revalidatePath("/");

  return NextResponse.json(
    { ok: true, revalidatedAt: new Date().toISOString() },
    { status: 200 },
  );
}
