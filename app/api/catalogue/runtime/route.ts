import { NextResponse } from "next/server";
import { readGeneratedCatalogueLite } from "@/lib/generated-runtime";

export const revalidate = 3600;

export async function GET() {
  const films = await readGeneratedCatalogueLite();
  return NextResponse.json({ films: films ?? [] });
}
