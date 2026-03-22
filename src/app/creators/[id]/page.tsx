"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { creators, formatNumber, formatCurrency } from "@/lib/mock-data";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const COLORS = ["#fe2c55", "#25f4ee", "#3b82f6", "#f59e0b", "#10b981", "#8b5cf6"];

export default function CreatorProfile() {
  const params = useParams();
  const creator = creators.find((c) => c.id === params.id);

  if (!creator) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Creator Not Found</h2>
          <Link href="/creators" className="text-primary hover:text-primary-dark">Back to Discovery</Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Back Button */}
      <Link href="/creators" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-white mb-6 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to Discovery
      </Link>

      {/* Profile Header */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-8 mb-6">
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-4xl">
            {creator.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-white">{creator.name}</h1>
              {creator.verified && (
                <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              )}
            </div>
            <p className="text-text-muted mb-2">{creator.handle} · {creator.category} · {creator.region}</p>
            <p className="text-sm text-gray-300 mb-4">{creator.bio}</p>
            <div className="flex flex-wrap gap-2">
              {creator.contentTags.map((tag) => (
                <span key={tag} className="text-xs bg-dark text-text-muted px-3 py-1 rounded-lg">#{tag}</span>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
              Invite to Campaign
            </button>
            <button className="px-6 py-2.5 bg-dark border border-dark-border text-white rounded-xl text-sm font-medium hover:border-primary/30 transition-colors">
              Save Creator
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-8 pt-6 border-t border-dark-border">
          <div className="text-center">
            <p className="text-xl font-bold text-white">{formatNumber(creator.followers)}</p>
            <p className="text-xs text-text-muted">Followers</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-white">{creator.engagementRate}%</p>
            <p className="text-xs text-text-muted">Eng. Rate</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-white">{formatNumber(creator.avgViews)}</p>
            <p className="text-xs text-text-muted">Avg Views</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-white">{formatNumber(creator.avgLikes)}</p>
            <p className="text-xs text-text-muted">Avg Likes</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-success">+{creator.recentGrowth}%</p>
            <p className="text-xs text-text-muted">Growth (30d)</p>
          </div>
          <div className="text-center">
            <p className="text-xl font-bold text-white">{formatCurrency(creator.priceRange.min)}-{formatCurrency(creator.priceRange.max)}</p>
            <p className="text-xs text-text-muted">Price Range</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Performance History */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Performance History</h2>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={creator.performanceHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333450" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(v) => formatNumber(v)} />
              <Tooltip
                contentStyle={{ backgroundColor: "#242538", border: "1px solid #333450", borderRadius: "12px" }}
                labelStyle={{ color: "#fff" }}
              />
              <Line type="monotone" dataKey="views" stroke="#fe2c55" strokeWidth={2} dot={{ fill: "#fe2c55", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Engagement Trend */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Engagement Rate Trend</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={creator.performanceHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333450" />
              <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: "#242538", border: "1px solid #333450", borderRadius: "12px" }}
                labelStyle={{ color: "#fff" }}
              />
              <Bar dataKey="engagement" fill="#25f4ee" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Audience Age */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Audience by Age</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={creator.audienceDemo} dataKey="pct" nameKey="age" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                {creator.audienceDemo.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#242538", border: "1px solid #333450", borderRadius: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Audience Gender */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Audience by Gender</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={creator.audienceGender} dataKey="pct" nameKey="gender" cx="50%" cy="50%" innerRadius={50} outerRadius={90} label={({ name, value }) => `${name}: ${value}%`} labelLine={false}>
                {creator.audienceGender.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#242538", border: "1px solid #333450", borderRadius: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Audience Region */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-6">Audience by Region</h2>
          <div className="space-y-3">
            {creator.audienceRegions.map((r, i) => (
              <div key={r.region}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-300">{r.region}</span>
                  <span className="text-sm text-white font-medium">{r.pct}%</span>
                </div>
                <div className="w-full bg-dark-border rounded-full h-2">
                  <div className="h-2 rounded-full" style={{ width: `${r.pct}%`, backgroundColor: COLORS[i % COLORS.length] }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Videos */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-6">Top Performing Videos</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {creator.topVideos.map((video, i) => (
            <div key={i} className="bg-dark border border-dark-border rounded-xl p-4 hover:border-primary/30 transition-colors">
              <div className="w-full h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg mb-3 flex items-center justify-center">
                <svg className="w-12 h-12 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-sm font-medium text-white mb-2">{video.title}</h3>
              <div className="flex items-center justify-between text-xs text-text-muted">
                <span>{formatNumber(video.views)} views</span>
                <span>{formatNumber(video.likes)} likes</span>
                <span>{video.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
