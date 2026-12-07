import { NextResponse } from "next/server";
import { getGalleryItems } from "~/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await getGalleryItems();
    return NextResponse.json(
      { ok: true, count: items.length, data: items },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load gallery";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
