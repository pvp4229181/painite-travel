import { NextResponse } from "next/server";
import { destinationCatalog } from "@/lib/content";

export const runtime = "nodejs";

export async function GET(request) {
  const destination = request.nextUrl.searchParams.get("destination")?.toLowerCase();
  const { source, data } = await destinationCatalog();
  const regions = data
    .filter(d => !destination || d.slug === destination)
    .flatMap(d => d.regions.map(r => ({ ...r, destination: d.slug })));
  return NextResponse.json({ source, data: regions });
}
