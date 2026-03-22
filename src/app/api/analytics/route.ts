import { NextResponse } from "next/server";
import { campaigns, creators } from "@/lib/mock-data";

export async function GET() {
  const totalImpressions = campaigns.reduce((acc, c) => acc + c.impressions, 0);
  const totalClicks = campaigns.reduce((acc, c) => acc + c.clicks, 0);
  const totalConversions = campaigns.reduce((acc, c) => acc + c.conversions, 0);
  const totalSpent = campaigns.reduce((acc, c) => acc + c.spent, 0);
  const totalBudget = campaigns.reduce((acc, c) => acc + c.budget, 0);

  return NextResponse.json({
    overview: {
      totalImpressions,
      totalClicks,
      totalConversions,
      totalSpent,
      totalBudget,
      avgCTR: totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(1) : 0,
      avgCPA: totalConversions > 0 ? (totalSpent / totalConversions).toFixed(2) : 0,
      avgROI: campaigns.filter((c) => c.roi > 0).reduce((acc, c) => acc + c.roi, 0) / campaigns.filter((c) => c.roi > 0).length,
    },
    activeCampaigns: campaigns.filter((c) => c.status === "active").length,
    totalCreators: creators.length,
  });
}
