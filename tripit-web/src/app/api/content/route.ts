import { NextResponse } from "next/server";
import { getSiteContent } from "~/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const content = await getSiteContent();
    return NextResponse.json(
      { ok: true, data: content },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load site content";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
