import { NextResponse } from "next/server";
import { COURSES } from "@/lib/courses-data";

/** Minimal CRS-compatible courses endpoint for the graded zip. */
export async function GET() {
  if (process.env.SIMULATE_API_DOWN === "1") {
    return NextResponse.json(
      { error: "CRS API is unreachable" },
      { status: 503 }
    );
  }

  return NextResponse.json({ data: COURSES });
}
