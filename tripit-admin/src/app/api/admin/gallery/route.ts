import { NextResponse } from "next/server";
import { z } from "zod";
import { triggerPublicSiteRevalidation } from "~/lib/revalidate";
import { requireAdminUser } from "~/lib/supabase/server";

const GalleryPayloadSchema = z.object({
  id: z
    .string()
    .min(2)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "ID must be lowercase letters, numbers, and hyphens"),
  column_num: z.coerce.number().int().min(1).max(4),
  kind: z.enum(["photo", "film"]),
  badge: z.string().max(60).nullable().optional(),
  duration: z.string().max(40).nullable().optional(),
  aspect: z.enum(["portrait", "landscape"]),
  instagram_url: z.string().url(),
  image_src: z.string().min(1),
  image_alt: z.string().max(240).default(""),
  image_width: z.coerce.number().int().positive().default(1080),
  image_height: z.coerce.number().int().positive().default(1080),
  sort_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});

export async function GET() {
  const { supabase, user, error } = await requireAdminUser();
  if (!supabase || !user) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const { data, error: dbError } = await supabase
    .from("gallery_items")
    .select("*")
    .order("sort_order", { ascending: true });

  if (dbError) {
    return NextResponse.json(
      { ok: false, error: dbError.message },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, data: data ?? [] }, { status: 200 });
}

export async function POST(request: Request) {
  const { supabase, user, error } = await requireAdminUser();
  if (!supabase || !user) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = GalleryPayloadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid gallery item",
        issues: parsed.error.flatten(),
      },
      { status: 400 },
    );
  }

  const payload = {
    ...parsed.data,
    badge: parsed.data.badge || null,
    duration: parsed.data.duration || null,
  };

  const { data, error: dbError } = await supabase
    .from("gallery_items")
    .upsert(payload, { onConflict: "id" })
    .select()
    .single();

  if (dbError) {
    return NextResponse.json(
      { ok: false, error: dbError.message },
      { status: 500 },
    );
  }

  const revalidated = await triggerPublicSiteRevalidation();
  return NextResponse.json({ ok: true, data, revalidated }, { status: 200 });
}

export async function PUT(request: Request) {
  return POST(request);
}

export async function DELETE(request: Request) {
  const { supabase, user, error } = await requireAdminUser();
  if (!supabase || !user) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Missing gallery item id" },
      { status: 400 },
    );
  }

  const { error: dbError } = await supabase
    .from("gallery_items")
    .delete()
    .eq("id", id);

  if (dbError) {
    return NextResponse.json(
      { ok: false, error: dbError.message },
      { status: 500 },
    );
  }

  const revalidated = await triggerPublicSiteRevalidation();
  return NextResponse.json({ ok: true, id, revalidated }, { status: 200 });
}
