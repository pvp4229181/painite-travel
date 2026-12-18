import { NextResponse } from "next/server";
import { journeyCatalog } from "@/lib/content";

export const runtime = "nodejs";

export async function GET(request) {
  const destination = request.nextUrl.searchParams.get("destination")?.toLowerCase();
  const { source, data } = await journeyCatalog();
  const tours = data.filter(j => !destination || j.destinations.includes(destination));
  tours.sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || a.days - b.days);
  return NextResponse.json({ source, data: tours });
}
