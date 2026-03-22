"use client";

import { useState } from "react";
import { campaigns, creators, formatNumber, formatCurrency } from "@/lib/mock-data";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from "recharts";
import StatCard from "@/components/StatCard";

const COLORS = ["#fe2c55", "#25f4ee", "#3b82f6", "#f59e0b", "#10b981", "#8b5cf6"];

const monthlyData = [
  { month: "Oct", impressions: 15000000, clicks: 450000, conversions: 22500, spend: 85000 },
  { month: "Nov", impressions: 18000000, clicks: 540000, conversions: 27000, spend: 95000 },
  { month: "Dec", impressions: 22000000, clicks: 660000, conversions: 33000, spend: 120000 },
  { month: "Jan", impressions: 20000000, clicks: 600000, conversions: 30000, spend: 110000 },
  { month: "Feb", impressions: 24000000, clicks: 720000, conversions: 36000, spend: 130000 },
  { month: "Mar", impressions: 21000000, clicks: 630000, conversions: 31500, spend: 115000 },
];

const campaignsByCategory = [
  { name: "Beauty", value: 35 },
  { name: "Fitness", value: 25 },
  { name: "Food", value: 15 },
  { name: "Tech", value: 12 },
  { name: "Fashion", value: 8 },
  { name: "Other", value: 5 },
];

const roiByChannel = [
  { channel: "In-Feed Ads", roi: 3.2, spend: 180000 },
  { channel: "Brand Takeover", roi: 2.8, spend: 150000 },
  { channel: "Hashtag Challenge", roi: 4.1, spend: 200000 },
  { channel: "Branded Effects", roi: 2.5, spend: 80000 },
  { channel: "TopView", roi: 3.5, spend: 120000 },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6m");

  const totalImpressions = campaigns.reduce((acc, c) => acc + c.impressions, 0);
  const totalClicks = campaigns.reduce((acc, c) => acc + c.clicks, 0);
  const totalConversions = campaigns.reduce((acc, c) => acc + c.conversions, 0);
  const totalSpent = campaigns.reduce((acc, c) => acc + c.spent, 0);
  const avgCTR = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(1) : "0";
  const avgCPA = totalConversions > 0 ? (totalSpent / totalConversions).toFixed(2) : "0";

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Analytics & Reports</h1>
          <p className="text-text-muted">Comprehensive insights across all campaigns</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-dark-card border border-dark-border rounded-xl overflow-hidden">
            {["1m", "3m", "6m", "1y"].map((t) => (
              <button key={t} onClick={() => setTimeRange(t)} className={`px-4 py-2 text-sm font-medium transition-colors ${timeRange === t ? "bg-primary text-white" : "text-text-muted hover:text-white"}`}>
                {t}
              </button>
            ))}
          </div>
          <button className="px-4 py-2 bg-dark-card border border-dark-border rounded-xl text-sm text-white hover:border-primary/30 transition-colors flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Export
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Impressions" value={formatNumber(totalImpressions)} change="18.2%" changeType="positive" icon="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        <StatCard title="Total Clicks" value={formatNumber(totalClicks)} change="15.7%" changeType="positive" icon="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
        <StatCard title="Avg CTR" value={`${avgCTR}%`} change="0.3%" changeType="positive" icon="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        <StatCard title="Avg CPA" value={`$${avgCPA}`} change="5.1%" changeType="negative" icon="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Impressions & Clicks Over Time */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Impressions & Clicks Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333450" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => formatNumber(v)} />
              <Tooltip contentStyle={{ backgroundColor: "#242538", border: "1px solid #333450", borderRadius: "12px" }} labelStyle={{ color: "#fff" }} formatter={(value) => formatNumber(value as number)} />
              <Area type="monotone" dataKey="impressions" stroke="#fe2c55" fill="#fe2c55" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="clicks" stroke="#25f4ee" fill="#25f4ee" fillOpacity={0.1} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Spend vs Conversions */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Spend vs Conversions</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333450" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis yAxisId="left" stroke="#9ca3af" fontSize={12} tickFormatter={(v) => `$${formatNumber(v)}`} />
              <YAxis yAxisId="right" orientation="right" stroke="#9ca3af" fontSize={12} tickFormatter={(v) => formatNumber(v)} />
              <Tooltip contentStyle={{ backgroundColor: "#242538", border: "1px solid #333450", borderRadius: "12px" }} labelStyle={{ color: "#fff" }} />
              <Line yAxisId="left" type="monotone" dataKey="spend" stroke="#f59e0b" strokeWidth={2} dot={{ fill: "#f59e0b", r: 4 }} />
              <Line yAxisId="right" type="monotone" dataKey="conversions" stroke="#10b981" strokeWidth={2} dot={{ fill: "#10b981", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Campaign Category Distribution */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Campaigns by Category</h2>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={campaignsByCategory} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                {campaignsByCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#242538", border: "1px solid #333450", borderRadius: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* ROI by Channel */}
        <div className="lg:col-span-2 bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">ROI by Ad Format</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={roiByChannel} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#333450" />
              <XAxis type="number" stroke="#9ca3af" fontSize={12} />
              <YAxis dataKey="channel" type="category" stroke="#9ca3af" fontSize={12} width={130} />
              <Tooltip contentStyle={{ backgroundColor: "#242538", border: "1px solid #333450", borderRadius: "12px" }} labelStyle={{ color: "#fff" }} />
              <Bar dataKey="roi" fill="#fe2c55" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Performing Creators */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-semibold text-white mb-6">Top Performing Creators</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-text-muted border-b border-dark-border">
                <th className="pb-3 pr-4">Rank</th>
                <th className="pb-3 pr-4">Creator</th>
                <th className="pb-3 pr-4">Followers</th>
                <th className="pb-3 pr-4">Avg Views</th>
                <th className="pb-3 pr-4">Engagement Rate</th>
                <th className="pb-3 pr-4">Growth (30d)</th>
                <th className="pb-3">Performance Score</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {creators
                .sort((a, b) => b.engagementRate * b.avgViews - a.engagementRate * a.avgViews)
                .map((creator, idx) => {
                  const score = ((creator.engagementRate / 10) * 40 + (creator.recentGrowth / 20) * 30 + (creator.avgViews / 5000000) * 30).toFixed(0);
                  return (
                    <tr key={creator.id} className="border-b border-dark-border/50 hover:bg-dark/30">
                      <td className="py-4 pr-4">
                        <span className={`text-sm font-bold ${idx < 3 ? "text-primary" : "text-text-muted"}`}>{idx + 1}</span>
                      </td>
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs">
                            {creator.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-white">{creator.name}</p>
                            <p className="text-xs text-text-muted">{creator.handle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 pr-4 text-white">{formatNumber(creator.followers)}</td>
                      <td className="py-4 pr-4 text-white">{formatNumber(creator.avgViews)}</td>
                      <td className="py-4 pr-4 text-white">{creator.engagementRate}%</td>
                      <td className="py-4 pr-4"><span className="text-success">+{creator.recentGrowth}%</span></td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-dark-border rounded-full h-2">
                            <div className="bg-primary rounded-full h-2" style={{ width: `${Math.min(Number(score), 100)}%` }} />
                          </div>
                          <span className="text-white font-medium">{score}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Best Performing Category</h3>
          <p className="text-2xl font-bold text-primary mb-1">Food & Beverage</p>
          <p className="text-sm text-text-muted">4.5x ROI average</p>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Peak Engagement Time</h3>
          <p className="text-2xl font-bold text-secondary mb-1">7PM - 9PM</p>
          <p className="text-sm text-text-muted">EST timezone</p>
        </div>
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h3 className="text-sm font-semibold text-white mb-4">Top Ad Format</h3>
          <p className="text-2xl font-bold text-success mb-1">Hashtag Challenge</p>
          <p className="text-sm text-text-muted">4.1x ROI average</p>
        </div>
      </div>
    </div>
  );
}
