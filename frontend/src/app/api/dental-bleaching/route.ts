import { NextResponse } from "next/server";
import { getDentalBleachingPage } from "@/src/lib/api/queries";

/**
 * API Route: /api/dental-bleaching
 *
 * Serves the local dental bleaching page data while the CMS content type is not connected.
 */
export async function GET() {
  try {
    const data = await getDentalBleachingPage();

    if (!data) {
      return NextResponse.json(
        { error: "Dental bleaching data not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch dental bleaching data" },
      { status: 500 },
    );
  }
}
