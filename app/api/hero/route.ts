import { NextResponse } from "next/server";
import { fetchNoodlePhoto } from "@/lib/pexels";

export async function GET() {
  const photo = await fetchNoodlePhoto();

  if (!photo) {
    return NextResponse.json({ url: null }, { status: 200 });
  }

  return NextResponse.json(photo, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
    },
  });
}
