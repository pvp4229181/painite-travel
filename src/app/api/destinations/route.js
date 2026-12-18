import { NextResponse } from "next/server";
import { destinationCatalog } from "@/lib/content";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json(await destinationCatalog());
}
