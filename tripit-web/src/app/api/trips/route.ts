import { NextResponse } from "next/server";
import { getLeavingSoonTrips } from "~/lib/content";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const trips = await getLeavingSoonTrips();
    return NextResponse.json(
      { ok: true, count: trips.length, data: trips },
      {
        status: 200,
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load trips";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
