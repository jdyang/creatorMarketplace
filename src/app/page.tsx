"use client";

import { creators, campaigns, trendingTopics, formatNumber, formatCurrency } from "@/lib/mock-data";
import StatCard from "@/components/StatCard";
import Link from "next/link";

export default function Dashboard() {
  const activeCreators = creators.length;
  const activeCampaigns = campaigns.filter((c) => c.status === "active").length;
  const totalImpressions = campaigns.reduce((acc, c) => acc + c.impressions, 0);
  const totalSpent = campaigns.reduce((acc, c) => acc + c.spent, 0);
  const avgROI = campaigns.filter((c) => c.roi > 0).reduce((acc, c) => acc + c.roi, 0) / campaigns.filter((c) => c.roi > 0).length;

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-text-muted">Overview of your TikTok Creator Marketplace</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Creators"
          value={formatNumber(activeCreators * 1000 + 2500)}
          change="12.5%"
          changeType="positive"
          icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <StatCard
          title="Active Campaigns"
          value={activeCampaigns.toString()}
          change="3"
          changeType="positive"
          icon="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
        <StatCard
          title="Total Impressions"
          value={formatNumber(totalImpressions)}
          change="18.2%"
          changeType="positive"
          icon="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
        <StatCard
          title="Total Spent"
          value={formatCurrency(totalSpent)}
          change="8.4%"
          changeType="neutral"
          icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Top Creators */}
        <div className="lg:col-span-2 bg-dark-card border border-dark-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Top Creators</h2>
            <Link href="/creators" className="text-sm text-primary hover:text-primary-dark transition-colors">
              View All →
            </Link>
          </div>
          <div className="space-y-4">
            {creators.slice(0, 5).map((creator, idx) => (
              <Link key={creator.id} href={`/creators/${creator.id}`} className="flex items-center gap-4 p-3 rounded-xl hover:bg-dark/50 transition-colors">
                <span className="text-sm font-medium text-text-muted w-6">{idx + 1}</span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                  {creator.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{creator.name}</p>
                  <p className="text-xs text-text-muted">{creator.handle} · {creator.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-white">{formatNumber(creator.followers)}</p>
                  <p className="text-xs text-success">+{creator.recentGrowth}%</p>
                </div>
                <div className="text-right hidden md:block">
                  <p className="text-sm font-medium text-white">{creator.engagementRate}%</p>
                  <p className="text-xs text-text-muted">Eng. Rate</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Trending Now */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-white">Trending Now</h2>
            <Link href="/trending" className="text-sm text-primary hover:text-primary-dark transition-colors">
              View All →
            </Link>
          </div>
          <div className="space-y-3">
            {trendingTopics.slice(0, 6).map((topic) => (
              <div key={topic.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-dark/50 transition-colors">
                <div>
                  <p className="text-sm font-medium text-secondary">{topic.hashtag}</p>
                  <p className="text-xs text-text-muted">{formatNumber(topic.views)} views</p>
                </div>
                <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-lg">
                  +{topic.growth}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Campaigns */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">Recent Campaigns</h2>
          <Link href="/campaigns" className="text-sm text-primary hover:text-primary-dark transition-colors">
            View All →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-text-muted border-b border-dark-border">
                <th className="pb-3 pr-4">Campaign</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Budget</th>
                <th className="pb-3 pr-4">Impressions</th>
                <th className="pb-3 pr-4">CTR</th>
                <th className="pb-3">ROI</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {campaigns.slice(0, 4).map((campaign) => (
                <tr key={campaign.id} className="border-b border-dark-border/50 hover:bg-dark/30">
                  <td className="py-4 pr-4">
                    <p className="font-medium text-white">{campaign.name}</p>
                    <p className="text-xs text-text-muted">{campaign.brand}</p>
                  </td>
                  <td className="py-4 pr-4">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                      campaign.status === "active" ? "bg-success/10 text-success" :
                      campaign.status === "paused" ? "bg-warning/10 text-warning" :
                      campaign.status === "completed" ? "bg-info/10 text-info" :
                      "bg-gray-500/10 text-gray-400"
                    }`}>
                      {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-4 pr-4 text-white">{formatCurrency(campaign.budget)}</td>
                  <td className="py-4 pr-4 text-white">{formatNumber(campaign.impressions)}</td>
                  <td className="py-4 pr-4 text-white">{campaign.ctr}%</td>
                  <td className="py-4 text-white">{campaign.roi > 0 ? `${campaign.roi}x` : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
