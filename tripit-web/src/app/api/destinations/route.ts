import { NextResponse } from "next/server";
import { getDestinations } from "~/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const destinations = await getDestinations();
    return NextResponse.json(
      { ok: true, count: destinations.length, data: destinations },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load destinations";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
