import { NextResponse } from "next/server";
import { experienceCatalog } from "@/lib/content";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json(await experienceCatalog());
}
