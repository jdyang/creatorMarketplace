import { NextResponse } from "next/server";
import { creators } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const region = searchParams.get("region");
  const search = searchParams.get("search");
  const sortBy = searchParams.get("sortBy") || "followers";

  let result = [...creators];

  if (category && category !== "All") {
    result = result.filter((c) => c.category === category);
  }
  if (region && region !== "All") {
    result = result.filter((c) => c.region === region);
  }
  if (search) {
    const s = search.toLowerCase();
    result = result.filter((c) => c.name.toLowerCase().includes(s) || c.handle.toLowerCase().includes(s));
  }

  result.sort((a, b) => {
    switch (sortBy) {
      case "engagementRate": return b.engagementRate - a.engagementRate;
      case "avgViews": return b.avgViews - a.avgViews;
      case "recentGrowth": return b.recentGrowth - a.recentGrowth;
      default: return b.followers - a.followers;
    }
  });

  return NextResponse.json({ creators: result, total: result.length });
}
