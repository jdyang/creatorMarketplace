import { NextResponse } from "next/server";
import { campaigns } from "@/lib/mock-data";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  let result = [...campaigns];
  if (status && status !== "all") {
    result = result.filter((c) => c.status === status);
  }

  return NextResponse.json({ campaigns: result, total: result.length });
}

export async function POST(request: Request) {
  const body = await request.json();
  const newCampaign = {
    id: `c${Date.now()}`,
    ...body,
    status: "draft",
    spent: 0,
    impressions: 0,
    clicks: 0,
    conversions: 0,
    ctr: 0,
    roi: 0,
    creators: 0,
  };
  return NextResponse.json({ campaign: newCampaign }, { status: 201 });
}
