"use client";

import { useState } from "react";
import { trendingTopics, creators, formatNumber } from "@/lib/mock-data";

const categoryFilters = ["All", "Beauty", "Fitness", "Dance", "Food", "Tech", "Comedy", "Fashion", "Gaming", "Health"];

export default function TrendingPage() {
  const [filter, setFilter] = useState("All");
  const [timeRange, setTimeRange] = useState("7d");

  const filtered = trendingTopics.filter((t) => filter === "All" || t.category === filter);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">TikTok Trending</h1>
        <p className="text-text-muted">Discover trending hashtags, sounds, and content on TikTok</p>
      </div>

      {/* Time Range */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex bg-dark-card border border-dark-border rounded-xl overflow-hidden">
          {["24h", "7d", "30d"].map((t) => (
            <button key={t} onClick={() => setTimeRange(t)} className={`px-4 py-2 text-sm font-medium transition-colors ${timeRange === t ? "bg-primary text-white" : "text-text-muted hover:text-white"}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categoryFilters.map((cat) => (
          <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-2 text-sm rounded-xl transition-colors ${filter === cat ? "bg-primary text-white" : "bg-dark-card border border-dark-border text-text-muted hover:text-white hover:border-primary/30"}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Trending Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {filtered.map((topic, idx) => {
          const relatedCreator = creators.find((c) => topic.relatedCreators.includes(c.id));
          return (
            <div key={topic.id} className="bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-primary/30 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className={`text-lg font-bold ${idx < 3 ? "text-primary" : "text-text-muted"}`}>#{idx + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold text-secondary">{topic.hashtag}</h3>
                    <p className="text-xs text-text-muted">{topic.category} · {topic.region}</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-lg">+{topic.growth}%</span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-dark rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-white">{formatNumber(topic.views)}</p>
                  <p className="text-xs text-text-muted">Total Views</p>
                </div>
                <div className="bg-dark rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-white">{topic.peakTime}</p>
                  <p className="text-xs text-text-muted">Peak Time</p>
                </div>
              </div>

              {/* Simulated trend line */}
              <div className="mb-4">
                <div className="flex items-end h-16 gap-1">
                  {Array.from({ length: 14 }, (_, i) => {
                    const h = 20 + Math.random() * 60 + (i / 14) * 20;
                    return <div key={i} className="flex-1 bg-gradient-to-t from-primary/30 to-primary rounded-t" style={{ height: `${h}%` }} />;
                  })}
                </div>
                <p className="text-xs text-text-muted mt-2">Trend over last {timeRange}</p>
              </div>

              {relatedCreator && (
                <div className="pt-4 border-t border-dark-border">
                  <p className="text-xs text-text-muted mb-2">Top Creator</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xs">
                      {relatedCreator.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{relatedCreator.name}</p>
                      <p className="text-xs text-text-muted">{formatNumber(relatedCreator.followers)} followers</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Trending Sounds Section */}
      <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-6">Trending Sounds</h2>
        <div className="space-y-3">
          {[
            { name: "Original Sound - Spring Vibes", artist: "Various", uses: 2800000, growth: 185 },
            { name: "Remix - Dance Challenge Beat", artist: "DJ TikTok", uses: 2200000, growth: 156 },
            { name: "Cooking ASMR Background", artist: "ChefBeats", uses: 1900000, growth: 120 },
            { name: "Motivational Workout Mix", artist: "FitMusic", uses: 1500000, growth: 98 },
            { name: "Comedy Timing SFX Pack", artist: "SoundFX Pro", uses: 1200000, growth: 85 },
          ].map((sound, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-dark/50 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/30 to-primary/30 flex items-center justify-center">
                <svg className="w-5 h-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{sound.name}</p>
                <p className="text-xs text-text-muted">{sound.artist}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-white">{formatNumber(sound.uses)}</p>
                <p className="text-xs text-text-muted">uses</p>
              </div>
              <span className="text-xs font-medium text-success bg-success/10 px-2 py-1 rounded-lg">+{sound.growth}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
