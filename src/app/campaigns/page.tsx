"use client";

import { useState } from "react";
import Link from "next/link";
import { campaigns, formatNumber, formatCurrency } from "@/lib/mock-data";

export default function CampaignsPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = campaigns.filter((c) => {
    if (statusFilter !== "all" && c.status !== statusFilter) return false;
    if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.brand.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalBudget = campaigns.reduce((acc, c) => acc + c.budget, 0);
  const totalSpent = campaigns.reduce((acc, c) => acc + c.spent, 0);
  const activeCampaigns = campaigns.filter((c) => c.status === "active").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Campaigns</h1>
          <p className="text-text-muted">Manage your influencer marketing campaigns</p>
        </div>
        <Link href="/campaigns/new" className="px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          New Campaign
        </Link>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-dark-card border border-dark-border rounded-2xl p-5">
          <p className="text-sm text-text-muted mb-1">Total Campaigns</p>
          <p className="text-2xl font-bold text-white">{campaigns.length}</p>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-2xl p-5">
          <p className="text-sm text-text-muted mb-1">Active</p>
          <p className="text-2xl font-bold text-success">{activeCampaigns}</p>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-2xl p-5">
          <p className="text-sm text-text-muted mb-1">Total Budget</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(totalBudget)}</p>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-2xl p-5">
          <p className="text-sm text-text-muted mb-1">Total Spent</p>
          <p className="text-2xl font-bold text-white">{formatCurrency(totalSpent)}</p>
          <div className="w-full bg-dark-border rounded-full h-1.5 mt-2">
            <div className="bg-primary rounded-full h-1.5" style={{ width: `${(totalSpent / totalBudget) * 100}%` }} />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex bg-dark-card border border-dark-border rounded-xl overflow-hidden">
          {["all", "active", "paused", "draft", "completed"].map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-2 text-sm font-medium transition-colors capitalize ${statusFilter === s ? "bg-primary text-white" : "text-text-muted hover:text-white"}`}>
              {s}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search campaigns..."
          className="bg-dark-card border border-dark-border rounded-xl px-4 py-2 text-sm text-white placeholder-text-muted focus:outline-none focus:border-primary flex-1 max-w-xs"
        />
      </div>

      {/* Campaign Table */}
      <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="text-left text-xs text-text-muted border-b border-dark-border">
              <th className="p-4">Campaign</th>
              <th className="p-4">Status</th>
              <th className="p-4">Budget / Spent</th>
              <th className="p-4">Creators</th>
              <th className="p-4">Impressions</th>
              <th className="p-4">Clicks</th>
              <th className="p-4">CTR</th>
              <th className="p-4">ROI</th>
              <th className="p-4">Period</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filtered.map((campaign) => (
              <tr key={campaign.id} className="border-b border-dark-border/50 hover:bg-dark/30 transition-colors">
                <td className="p-4">
                  <div>
                    <p className="font-medium text-white">{campaign.name}</p>
                    <p className="text-xs text-text-muted">{campaign.brand} · {campaign.category}</p>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                    campaign.status === "active" ? "bg-success/10 text-success" :
                    campaign.status === "paused" ? "bg-warning/10 text-warning" :
                    campaign.status === "completed" ? "bg-info/10 text-info" :
                    "bg-gray-500/10 text-gray-400"
                  }`}>
                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                  </span>
                </td>
                <td className="p-4">
                  <p className="text-white">{formatCurrency(campaign.budget)}</p>
                  <div className="w-full bg-dark-border rounded-full h-1 mt-1">
                    <div className="bg-primary rounded-full h-1" style={{ width: `${campaign.budget > 0 ? (campaign.spent / campaign.budget) * 100 : 0}%` }} />
                  </div>
                  <p className="text-xs text-text-muted mt-1">{formatCurrency(campaign.spent)} spent</p>
                </td>
                <td className="p-4 text-white">{campaign.creators}</td>
                <td className="p-4 text-white">{formatNumber(campaign.impressions)}</td>
                <td className="p-4 text-white">{formatNumber(campaign.clicks)}</td>
                <td className="p-4 text-white">{campaign.ctr}%</td>
                <td className="p-4">
                  <span className={`font-medium ${campaign.roi >= 3 ? "text-success" : campaign.roi > 0 ? "text-warning" : "text-text-muted"}`}>
                    {campaign.roi > 0 ? `${campaign.roi}x` : "-"}
                  </span>
                </td>
                <td className="p-4">
                  <p className="text-xs text-text-muted">{campaign.startDate}</p>
                  <p className="text-xs text-text-muted">{campaign.endDate}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
