import { NextRequest, NextResponse } from "next/server";
import { fetchNoodleVideos } from "@/lib/pexels";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const perPage = parseInt(searchParams.get("per_page") || "10", 10);
  const seed = searchParams.get("seed")
    ? parseInt(searchParams.get("seed")!, 10)
    : undefined;

  const data = await fetchNoodleVideos(page, Math.min(perPage, 15), seed);

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
    },
  });
}
