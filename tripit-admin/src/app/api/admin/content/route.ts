import { NextResponse } from "next/server";
import { z } from "zod";
import { triggerPublicSiteRevalidation } from "~/lib/revalidate";
import { requireAdminUser } from "~/lib/supabase/server";

const ALLOWED_KEYS = [
  "stats",
  "site_config",
  "hero",
  "who_we_are",
  "destinations_copy",
  "for_schools",
  "partner_schools",
  "how_it_works",
  "process_steps",
  "past_trips_copy",
  "after_the_trip_copy",
  "after_trip_features",
  "final_cta",
] as const;

const UpdateContentSchema = z.object({
  key: z.enum(ALLOWED_KEYS),
  value: z.unknown(),
});

export async function GET() {
  const { supabase, user, error } = await requireAdminUser();
  if (!supabase || !user) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const { data, error: dbError } = await supabase
    .from("site_content")
    .select("key, value, updated_at");

  if (dbError) {
    return NextResponse.json(
      { ok: false, error: dbError.message },
      { status: 500 },
    );
  }

  const map: Record<string, unknown> = {};
  for (const row of data ?? []) {
    map[row.key as string] = row.value;
  }

  return NextResponse.json({ ok: true, data: map }, { status: 200 });
}

export async function PUT(request: Request) {
  const { supabase, user, error } = await requireAdminUser();
  if (!supabase || !user) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = UpdateContentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid payload", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { key, value } = parsed.data;
  const { error: upsertError } = await supabase
    .from("site_content")
    .upsert({ key, value }, { onConflict: "key" });

  if (upsertError) {
    return NextResponse.json(
      { ok: false, error: upsertError.message },
      { status: 500 },
    );
  }

  const revalidated = await triggerPublicSiteRevalidation();

  return NextResponse.json(
    { ok: true, key, revalidated },
    { status: 200 },
  );
}
