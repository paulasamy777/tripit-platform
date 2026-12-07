import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminUser } from "~/lib/supabase/server";

const UpdateStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["pending", "paid", "failed", "cancelled"]),
});

export async function GET() {
  const { supabase, user, error } = await requireAdminUser();
  if (!supabase || !user) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const { data, error: dbError } = await supabase
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  if (dbError) {
    return NextResponse.json(
      { ok: false, error: dbError.message },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, data: data ?? [] }, { status: 200 });
}

export async function PATCH(request: Request) {
  const { supabase, user, error } = await requireAdminUser();
  if (!supabase || !user) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const body: unknown = await request.json().catch(() => null);
  const parsed = UpdateStatusSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid status update" },
      { status: 400 },
    );
  }

  const { data, error: dbError } = await supabase
    .from("bookings")
    .update({ status: parsed.data.status })
    .eq("id", parsed.data.id)
    .select()
    .single();

  if (dbError) {
    return NextResponse.json(
      { ok: false, error: dbError.message },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, data }, { status: 200 });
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
      { ok: false, error: "Missing booking id" },
      { status: 400 },
    );
  }

  const { error: dbError } = await supabase
    .from("bookings")
    .delete()
    .eq("id", id);

  if (dbError) {
    return NextResponse.json(
      { ok: false, error: dbError.message },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, id }, { status: 200 });
}
