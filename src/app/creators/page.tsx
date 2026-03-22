"use client";

import { useState } from "react";
import Link from "next/link";
import { creators, formatNumber, formatCurrency } from "@/lib/mock-data";

const categories = ["All", "Beauty & Fashion", "Fitness & Health", "Dance & Entertainment", "Food & Cooking", "Tech & Gaming", "Comedy & Skit"];
const regions = ["All", "US", "UK", "KR", "MX"];
const sortOptions = ["Followers", "Engagement Rate", "Avg Views", "Recent Growth"];

export default function CreatorDiscovery() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("Followers");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filtered = creators
    .filter((c) => {
      if (search && !c.name.toLowerCase().includes(search.toLowerCase()) && !c.handle.toLowerCase().includes(search.toLowerCase())) return false;
      if (category !== "All" && c.category !== category) return false;
      if (region !== "All" && c.region !== region) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "Engagement Rate": return b.engagementRate - a.engagementRate;
        case "Avg Views": return b.avgViews - a.avgViews;
        case "Recent Growth": return b.recentGrowth - a.recentGrowth;
        default: return b.followers - a.followers;
      }
    });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Creator Discovery</h1>
          <p className="text-text-muted">Find and connect with top TikTok creators (10M+ followers)</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setViewMode("grid")} className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-primary text-white" : "bg-dark-card text-text-muted"}`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
          </button>
          <button onClick={() => setViewMode("list")} className={`p-2 rounded-lg ${viewMode === "list" ? "bg-primary text-white" : "bg-dark-card text-text-muted"}`}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs text-text-muted mb-2">Search Creator</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Name or @handle..."
              className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs text-text-muted mb-2">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary">
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-text-muted mb-2">Region</label>
            <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary">
              {regions.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-text-muted mb-2">Sort By</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary">
              {sortOptions.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4 text-sm text-text-muted">{filtered.length} creators found</div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((creator) => (
            <Link key={creator.id} href={`/creators/${creator.id}`} className="bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-primary/30 transition-all group">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl">
                  {creator.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white group-hover:text-primary transition-colors">{creator.name}</h3>
                    {creator.verified && (
                      <svg className="w-4 h-4 text-secondary" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    )}
                  </div>
                  <p className="text-sm text-text-muted">{creator.handle}</p>
                </div>
              </div>
              <p className="text-xs text-text-muted mb-4 line-clamp-2">{creator.bio}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-lg">{creator.category}</span>
                <span className="text-xs bg-dark text-text-muted px-2 py-1 rounded-lg">{creator.region}</span>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-dark-border">
                <div className="text-center">
                  <p className="text-sm font-semibold text-white">{formatNumber(creator.followers)}</p>
                  <p className="text-xs text-text-muted">Followers</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-white">{creator.engagementRate}%</p>
                  <p className="text-xs text-text-muted">Eng. Rate</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-white">{formatNumber(creator.avgViews)}</p>
                  <p className="text-xs text-text-muted">Avg Views</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-dark-border flex items-center justify-between">
                <span className="text-xs text-text-muted">{formatCurrency(creator.priceRange.min)} - {formatCurrency(creator.priceRange.max)}</span>
                <span className="text-xs text-success font-medium">+{creator.recentGrowth}% growth</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-dark-card border border-dark-border rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs text-text-muted border-b border-dark-border">
                <th className="p-4">Creator</th>
                <th className="p-4">Category</th>
                <th className="p-4">Followers</th>
                <th className="p-4">Eng. Rate</th>
                <th className="p-4">Avg Views</th>
                <th className="p-4">Growth</th>
                <th className="p-4">Price Range</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filtered.map((creator) => (
                <tr key={creator.id} className="border-b border-dark-border/50 hover:bg-dark/30">
                  <td className="p-4">
                    <Link href={`/creators/${creator.id}`} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                        {creator.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-white hover:text-primary">{creator.name}</p>
                        <p className="text-xs text-text-muted">{creator.handle}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="p-4"><span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-lg">{creator.category}</span></td>
                  <td className="p-4 text-white">{formatNumber(creator.followers)}</td>
                  <td className="p-4 text-white">{creator.engagementRate}%</td>
                  <td className="p-4 text-white">{formatNumber(creator.avgViews)}</td>
                  <td className="p-4"><span className="text-success">+{creator.recentGrowth}%</span></td>
                  <td className="p-4 text-text-muted">{formatCurrency(creator.priceRange.min)} - {formatCurrency(creator.priceRange.max)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
