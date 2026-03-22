import { NextResponse } from "next/server";
import { trendingTopics } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  let result = [...trendingTopics];
  if (category && category !== "All") {
    result = result.filter((t) => t.category === category);
  }

  result.sort((a, b) => b.growth - a.growth);
  return NextResponse.json({ trending: result, total: result.length });
}
