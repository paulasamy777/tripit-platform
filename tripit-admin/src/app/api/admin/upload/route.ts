import { NextResponse } from "next/server";
import { requireAdminUser } from "~/lib/supabase/server";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  const { supabase, user, error } = await requireAdminUser();
  if (!supabase || !user) {
    return NextResponse.json({ ok: false, error }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");
  const folder = String(formData?.get("folder") || "uploads").replace(
    /[^a-z0-9-_]/gi,
    "",
  );

  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "No image file provided" },
      { status: 400 },
    );
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unsupported file type. Use JPG, PNG, WebP, or AVIF.",
      },
      { status: 400 },
    );
  }

  if (file.size > MAX_SIZE_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Image must be 10 MB or smaller." },
      { status: 400 },
    );
  }

  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const safeBase = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, 40);
  const filePath = `${folder}/${Date.now()}-${safeBase || "image"}.${ext}`;

  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await supabase.storage
    .from("tripit-media")
    .upload(filePath, buffer, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json(
      { ok: false, error: uploadError.message },
      { status: 500 },
    );
  }

  const { data: publicUrlData } = supabase.storage
    .from("tripit-media")
    .getPublicUrl(filePath);

  return NextResponse.json(
    {
      ok: true,
      url: publicUrlData.publicUrl,
      path: filePath,
    },
    { status: 200 },
  );
}
