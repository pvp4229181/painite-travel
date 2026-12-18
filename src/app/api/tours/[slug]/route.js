import { NextResponse } from "next/server";
import { journeyCatalog } from "@/lib/content";

export const runtime = "nodejs";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const { source, data } = await journeyCatalog();
  const tour = data.find(j => j.slug === slug);
  if (!tour) return NextResponse.json({ error: "Tour not found." }, { status: 404 });
  return NextResponse.json({ source, data: tour });
}
