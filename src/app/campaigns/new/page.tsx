"use client";

import { useState } from "react";
import Link from "next/link";

export default function NewCampaignPage() {
  const [form, setForm] = useState({
    name: "",
    brand: "",
    objective: "Brand Awareness",
    category: "Beauty & Skincare",
    budget: "",
    startDate: "",
    endDate: "",
    description: "",
    targetRegions: [] as string[],
    targetAge: [] as string[],
  });

  const objectives = ["Brand Awareness", "App Installs", "Sales", "Engagement", "Product Launch", "Traffic"];
  const categories = ["Beauty & Skincare", "Fitness & Health", "Fashion", "Food & Beverage", "Technology", "Gaming", "Entertainment"];
  const regions = ["US", "UK", "Canada", "Australia", "Korea", "Japan", "SEA", "Europe", "Latin America", "Global"];
  const ageGroups = ["13-17", "18-24", "25-34", "35-44", "45+"];

  const toggleArray = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  return (
    <div className="max-w-3xl">
      <Link href="/campaigns" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-white mb-6 transition-colors">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to Campaigns
      </Link>

      <h1 className="text-3xl font-bold text-white mb-2">Create New Campaign</h1>
      <p className="text-text-muted mb-8">Set up a new influencer marketing campaign</p>

      <div className="space-y-6">
        {/* Basic Info */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-text-muted mb-2">Campaign Name *</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Summer Beauty Launch" className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-text-muted focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm text-text-muted mb-2">Brand Name *</label>
              <input type="text" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="e.g., GlowSkin Co." className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-text-muted focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm text-text-muted mb-2">Objective</label>
              <select value={form.objective} onChange={(e) => setForm({ ...form, objective: e.target.value })} className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary">
                {objectives.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-text-muted mb-2">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary">
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm text-text-muted mb-2">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe your campaign goals and requirements..." rows={3} className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-text-muted focus:outline-none focus:border-primary resize-none" />
          </div>
        </div>

        {/* Budget & Timeline */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Budget & Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-text-muted mb-2">Budget (USD) *</label>
              <input type="number" value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })} placeholder="e.g., 50000" className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white placeholder-text-muted focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm text-text-muted mb-2">Start Date *</label>
              <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm text-text-muted mb-2">End Date *</label>
              <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} className="w-full bg-dark border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary" />
            </div>
          </div>
        </div>

        {/* Targeting */}
        <div className="bg-dark-card border border-dark-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Target Audience</h2>
          <div className="mb-4">
            <label className="block text-sm text-text-muted mb-2">Target Regions</label>
            <div className="flex flex-wrap gap-2">
              {regions.map((r) => (
                <button key={r} onClick={() => setForm({ ...form, targetRegions: toggleArray(form.targetRegions, r) })} className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${form.targetRegions.includes(r) ? "bg-primary text-white" : "bg-dark border border-dark-border text-text-muted hover:border-primary/30"}`}>
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm text-text-muted mb-2">Target Age Groups</label>
            <div className="flex flex-wrap gap-2">
              {ageGroups.map((a) => (
                <button key={a} onClick={() => setForm({ ...form, targetAge: toggleArray(form.targetAge, a) })} className={`px-3 py-1.5 text-xs rounded-lg transition-colors ${form.targetAge.includes(a) ? "bg-primary text-white" : "bg-dark border border-dark-border text-text-muted hover:border-primary/30"}`}>
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="px-8 py-3 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors">
            Create Campaign
          </button>
          <button className="px-8 py-3 bg-dark-card border border-dark-border text-white rounded-xl text-sm font-medium hover:border-primary/30 transition-colors">
            Save as Draft
          </button>
          <Link href="/campaigns" className="px-8 py-3 text-text-muted text-sm hover:text-white transition-colors">
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
}
