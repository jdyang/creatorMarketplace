export interface Creator {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  followers: number;
  avgViews: number;
  engagementRate: number;
  category: string;
  region: string;
  bio: string;
  verified: boolean;
  recentGrowth: number;
  avgLikes: number;
  avgComments: number;
  avgShares: number;
  topVideos: { title: string; views: number; likes: number; date: string }[];
  audienceDemo: { age: string; pct: number }[];
  audienceGender: { gender: string; pct: number }[];
  audienceRegions: { region: string; pct: number }[];
  priceRange: { min: number; max: number };
  contentTags: string[];
  performanceHistory: { month: string; views: number; engagement: number }[];
}

export interface Campaign {
  id: string;
  name: string;
  brand: string;
  status: "draft" | "active" | "paused" | "completed";
  budget: number;
  spent: number;
  startDate: string;
  endDate: string;
  creators: number;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  roi: number;
  objective: string;
  category: string;
}

export interface TrendingTopic {
  id: string;
  hashtag: string;
  views: number;
  growth: number;
  category: string;
  relatedCreators: string[];
  peakTime: string;
  region: string;
}

export const creators: Creator[] = [
  {
    id: "1",
    name: "Sophia Chen",
    handle: "@sophiachen",
    avatar: "",
    followers: 15200000,
    avgViews: 3200000,
    engagementRate: 8.5,
    category: "Beauty & Fashion",
    region: "US",
    bio: "Beauty guru & fashion icon. Sharing daily looks and skincare routines.",
    verified: true,
    recentGrowth: 12.3,
    avgLikes: 450000,
    avgComments: 28000,
    avgShares: 15000,
    topVideos: [
      { title: "Spring Makeup Tutorial 2026", views: 8500000, likes: 1200000, date: "2026-03-10" },
      { title: "Get Ready With Me - NYFW", views: 6200000, likes: 890000, date: "2026-02-15" },
      { title: "Skincare Routine for Glowing Skin", views: 5800000, likes: 760000, date: "2026-01-20" },
    ],
    audienceDemo: [
      { age: "13-17", pct: 15 },
      { age: "18-24", pct: 42 },
      { age: "25-34", pct: 28 },
      { age: "35-44", pct: 10 },
      { age: "45+", pct: 5 },
    ],
    audienceGender: [
      { gender: "Female", pct: 78 },
      { gender: "Male", pct: 20 },
      { gender: "Other", pct: 2 },
    ],
    audienceRegions: [
      { region: "US", pct: 45 },
      { region: "UK", pct: 15 },
      { region: "Canada", pct: 10 },
      { region: "Australia", pct: 8 },
      { region: "Other", pct: 22 },
    ],
    priceRange: { min: 15000, max: 45000 },
    contentTags: ["beauty", "fashion", "skincare", "makeup", "lifestyle"],
    performanceHistory: [
      { month: "Oct", views: 2800000, engagement: 7.8 },
      { month: "Nov", views: 3100000, engagement: 8.1 },
      { month: "Dec", views: 3500000, engagement: 8.3 },
      { month: "Jan", views: 3000000, engagement: 8.0 },
      { month: "Feb", views: 3300000, engagement: 8.4 },
      { month: "Mar", views: 3200000, engagement: 8.5 },
    ],
  },
  {
    id: "2",
    name: "Marcus Johnson",
    handle: "@marcusfitj",
    avatar: "",
    followers: 12800000,
    avgViews: 2800000,
    engagementRate: 7.2,
    category: "Fitness & Health",
    region: "US",
    bio: "Certified personal trainer. Transform your body, transform your life.",
    verified: true,
    recentGrowth: 8.7,
    avgLikes: 380000,
    avgComments: 22000,
    avgShares: 18000,
    topVideos: [
      { title: "30-Day Ab Challenge Results", views: 12000000, likes: 1800000, date: "2026-03-05" },
      { title: "Full Body HIIT - No Equipment", views: 7500000, likes: 980000, date: "2026-02-20" },
      { title: "Meal Prep for Muscle Gain", views: 5200000, likes: 720000, date: "2026-01-28" },
    ],
    audienceDemo: [
      { age: "13-17", pct: 10 },
      { age: "18-24", pct: 38 },
      { age: "25-34", pct: 35 },
      { age: "35-44", pct: 12 },
      { age: "45+", pct: 5 },
    ],
    audienceGender: [
      { gender: "Female", pct: 35 },
      { gender: "Male", pct: 63 },
      { gender: "Other", pct: 2 },
    ],
    audienceRegions: [
      { region: "US", pct: 52 },
      { region: "UK", pct: 12 },
      { region: "Brazil", pct: 8 },
      { region: "India", pct: 7 },
      { region: "Other", pct: 21 },
    ],
    priceRange: { min: 12000, max: 35000 },
    contentTags: ["fitness", "workout", "health", "nutrition", "motivation"],
    performanceHistory: [
      { month: "Oct", views: 2400000, engagement: 6.8 },
      { month: "Nov", views: 2600000, engagement: 7.0 },
      { month: "Dec", views: 2500000, engagement: 6.9 },
      { month: "Jan", views: 3200000, engagement: 7.5 },
      { month: "Feb", views: 2900000, engagement: 7.3 },
      { month: "Mar", views: 2800000, engagement: 7.2 },
    ],
  },
  {
    id: "3",
    name: "Luna Park",
    handle: "@lunapark_dance",
    avatar: "",
    followers: 18500000,
    avgViews: 4500000,
    engagementRate: 9.1,
    category: "Dance & Entertainment",
    region: "KR",
    bio: "K-pop dance cover queen. Making the world dance one video at a time.",
    verified: true,
    recentGrowth: 15.2,
    avgLikes: 620000,
    avgComments: 35000,
    avgShares: 42000,
    topVideos: [
      { title: "NewJeans Viral Dance Cover", views: 22000000, likes: 3200000, date: "2026-03-12" },
      { title: "Dance Tutorial - Easy Steps", views: 11000000, likes: 1500000, date: "2026-02-25" },
      { title: "K-pop Random Dance Challenge", views: 9800000, likes: 1400000, date: "2026-02-01" },
    ],
    audienceDemo: [
      { age: "13-17", pct: 28 },
      { age: "18-24", pct: 45 },
      { age: "25-34", pct: 18 },
      { age: "35-44", pct: 6 },
      { age: "45+", pct: 3 },
    ],
    audienceGender: [
      { gender: "Female", pct: 65 },
      { gender: "Male", pct: 33 },
      { gender: "Other", pct: 2 },
    ],
    audienceRegions: [
      { region: "Korea", pct: 30 },
      { region: "US", pct: 20 },
      { region: "Japan", pct: 15 },
      { region: "SEA", pct: 18 },
      { region: "Other", pct: 17 },
    ],
    priceRange: { min: 20000, max: 55000 },
    contentTags: ["dance", "kpop", "entertainment", "covers", "tutorial"],
    performanceHistory: [
      { month: "Oct", views: 3800000, engagement: 8.5 },
      { month: "Nov", views: 4000000, engagement: 8.8 },
      { month: "Dec", views: 4200000, engagement: 8.9 },
      { month: "Jan", views: 4100000, engagement: 9.0 },
      { month: "Feb", views: 4800000, engagement: 9.2 },
      { month: "Mar", views: 4500000, engagement: 9.1 },
    ],
  },
  {
    id: "4",
    name: "Jake Williams",
    handle: "@jakecooks",
    avatar: "",
    followers: 11200000,
    avgViews: 2100000,
    engagementRate: 6.8,
    category: "Food & Cooking",
    region: "UK",
    bio: "Home chef extraordinaire. Quick recipes for busy people.",
    verified: true,
    recentGrowth: 6.4,
    avgLikes: 310000,
    avgComments: 19000,
    avgShares: 25000,
    topVideos: [
      { title: "5-Minute Pasta Hack", views: 9200000, likes: 1300000, date: "2026-03-08" },
      { title: "Street Food at Home", views: 6800000, likes: 920000, date: "2026-02-18" },
      { title: "Budget Meals Under $5", views: 5500000, likes: 780000, date: "2026-01-25" },
    ],
    audienceDemo: [
      { age: "13-17", pct: 8 },
      { age: "18-24", pct: 32 },
      { age: "25-34", pct: 38 },
      { age: "35-44", pct: 15 },
      { age: "45+", pct: 7 },
    ],
    audienceGender: [
      { gender: "Female", pct: 55 },
      { gender: "Male", pct: 43 },
      { gender: "Other", pct: 2 },
    ],
    audienceRegions: [
      { region: "UK", pct: 35 },
      { region: "US", pct: 25 },
      { region: "Australia", pct: 12 },
      { region: "Canada", pct: 10 },
      { region: "Other", pct: 18 },
    ],
    priceRange: { min: 10000, max: 28000 },
    contentTags: ["food", "cooking", "recipes", "kitchen", "budget"],
    performanceHistory: [
      { month: "Oct", views: 1900000, engagement: 6.5 },
      { month: "Nov", views: 2000000, engagement: 6.6 },
      { month: "Dec", views: 2300000, engagement: 6.9 },
      { month: "Jan", views: 2100000, engagement: 6.7 },
      { month: "Feb", views: 2200000, engagement: 6.8 },
      { month: "Mar", views: 2100000, engagement: 6.8 },
    ],
  },
  {
    id: "5",
    name: "Aisha Rahman",
    handle: "@aishatech",
    avatar: "",
    followers: 10500000,
    avgViews: 1800000,
    engagementRate: 7.5,
    category: "Tech & Gaming",
    region: "US",
    bio: "Tech reviewer & gamer. Making tech accessible for everyone.",
    verified: true,
    recentGrowth: 10.1,
    avgLikes: 280000,
    avgComments: 32000,
    avgShares: 12000,
    topVideos: [
      { title: "iPhone 17 Honest Review", views: 8800000, likes: 1200000, date: "2026-03-15" },
      { title: "Best Gaming Setup 2026", views: 6500000, likes: 890000, date: "2026-02-22" },
      { title: "AI Tools That Changed My Life", views: 7200000, likes: 980000, date: "2026-01-30" },
    ],
    audienceDemo: [
      { age: "13-17", pct: 18 },
      { age: "18-24", pct: 40 },
      { age: "25-34", pct: 30 },
      { age: "35-44", pct: 8 },
      { age: "45+", pct: 4 },
    ],
    audienceGender: [
      { gender: "Female", pct: 40 },
      { gender: "Male", pct: 58 },
      { gender: "Other", pct: 2 },
    ],
    audienceRegions: [
      { region: "US", pct: 42 },
      { region: "India", pct: 18 },
      { region: "UK", pct: 10 },
      { region: "Germany", pct: 8 },
      { region: "Other", pct: 22 },
    ],
    priceRange: { min: 10000, max: 30000 },
    contentTags: ["tech", "gaming", "reviews", "gadgets", "AI"],
    performanceHistory: [
      { month: "Oct", views: 1500000, engagement: 7.0 },
      { month: "Nov", views: 1600000, engagement: 7.2 },
      { month: "Dec", views: 1700000, engagement: 7.3 },
      { month: "Jan", views: 1900000, engagement: 7.5 },
      { month: "Feb", views: 1850000, engagement: 7.4 },
      { month: "Mar", views: 1800000, engagement: 7.5 },
    ],
  },
  {
    id: "6",
    name: "Carlos Mendez",
    handle: "@carloscomedy",
    avatar: "",
    followers: 14200000,
    avgViews: 3800000,
    engagementRate: 8.9,
    category: "Comedy & Skit",
    region: "MX",
    bio: "Making you laugh one skit at a time. Bilingual comedy king.",
    verified: true,
    recentGrowth: 11.5,
    avgLikes: 520000,
    avgComments: 38000,
    avgShares: 55000,
    topVideos: [
      { title: "When Your Mom Finds Your Phone", views: 18000000, likes: 2500000, date: "2026-03-01" },
      { title: "School vs Reality", views: 12000000, likes: 1800000, date: "2026-02-10" },
      { title: "Bilingual Problems", views: 10500000, likes: 1500000, date: "2026-01-15" },
    ],
    audienceDemo: [
      { age: "13-17", pct: 25 },
      { age: "18-24", pct: 40 },
      { age: "25-34", pct: 22 },
      { age: "35-44", pct: 9 },
      { age: "45+", pct: 4 },
    ],
    audienceGender: [
      { gender: "Female", pct: 48 },
      { gender: "Male", pct: 50 },
      { gender: "Other", pct: 2 },
    ],
    audienceRegions: [
      { region: "Mexico", pct: 30 },
      { region: "US", pct: 28 },
      { region: "Spain", pct: 12 },
      { region: "Colombia", pct: 10 },
      { region: "Other", pct: 20 },
    ],
    priceRange: { min: 14000, max: 40000 },
    contentTags: ["comedy", "skit", "humor", "bilingual", "entertainment"],
    performanceHistory: [
      { month: "Oct", views: 3200000, engagement: 8.2 },
      { month: "Nov", views: 3500000, engagement: 8.5 },
      { month: "Dec", views: 3800000, engagement: 8.7 },
      { month: "Jan", views: 3600000, engagement: 8.6 },
      { month: "Feb", views: 3900000, engagement: 8.8 },
      { month: "Mar", views: 3800000, engagement: 8.9 },
    ],
  },
];

export const campaigns: Campaign[] = [
  {
    id: "c1",
    name: "Spring Beauty Launch",
    brand: "GlowSkin Co.",
    status: "active",
    budget: 150000,
    spent: 89000,
    startDate: "2026-03-01",
    endDate: "2026-04-30",
    creators: 5,
    impressions: 12500000,
    clicks: 375000,
    conversions: 18750,
    ctr: 3.0,
    roi: 3.2,
    objective: "Brand Awareness",
    category: "Beauty & Skincare",
  },
  {
    id: "c2",
    name: "Fitness App Launch",
    brand: "FitTrack Pro",
    status: "active",
    budget: 200000,
    spent: 125000,
    startDate: "2026-02-15",
    endDate: "2026-05-15",
    creators: 8,
    impressions: 18200000,
    clicks: 546000,
    conversions: 27300,
    ctr: 3.0,
    roi: 2.8,
    objective: "App Installs",
    category: "Fitness & Health",
  },
  {
    id: "c3",
    name: "Summer Gaming Tournament",
    brand: "GameZone",
    status: "draft",
    budget: 300000,
    spent: 0,
    startDate: "2026-06-01",
    endDate: "2026-08-31",
    creators: 0,
    impressions: 0,
    clicks: 0,
    conversions: 0,
    ctr: 0,
    roi: 0,
    objective: "Engagement",
    category: "Gaming",
  },
  {
    id: "c4",
    name: "Holiday Food Festival",
    brand: "TasteBox",
    status: "completed",
    budget: 100000,
    spent: 98000,
    startDate: "2025-12-01",
    endDate: "2026-01-15",
    creators: 6,
    impressions: 22000000,
    clicks: 660000,
    conversions: 33000,
    ctr: 3.0,
    roi: 4.5,
    objective: "Sales",
    category: "Food & Beverage",
  },
  {
    id: "c5",
    name: "K-Pop Dance Challenge",
    brand: "BeatWear",
    status: "active",
    budget: 180000,
    spent: 72000,
    startDate: "2026-03-10",
    endDate: "2026-05-10",
    creators: 4,
    impressions: 8500000,
    clicks: 340000,
    conversions: 13600,
    ctr: 4.0,
    roi: 2.5,
    objective: "Brand Awareness",
    category: "Fashion",
  },
  {
    id: "c6",
    name: "Tech Gadget Review Series",
    brand: "NovaTech",
    status: "paused",
    budget: 120000,
    spent: 45000,
    startDate: "2026-02-01",
    endDate: "2026-04-30",
    creators: 3,
    impressions: 6200000,
    clicks: 248000,
    conversions: 9920,
    ctr: 4.0,
    roi: 2.1,
    objective: "Product Launch",
    category: "Technology",
  },
];

export const trendingTopics: TrendingTopic[] = [
  { id: "t1", hashtag: "#SpringGlowUp", views: 580000000, growth: 245, category: "Beauty", relatedCreators: ["1"], peakTime: "2PM EST", region: "Global" },
  { id: "t2", hashtag: "#30DayChallenge", views: 420000000, growth: 180, category: "Fitness", relatedCreators: ["2"], peakTime: "7AM EST", region: "US" },
  { id: "t3", hashtag: "#KpopDanceChallenge", views: 890000000, growth: 320, category: "Dance", relatedCreators: ["3"], peakTime: "8PM KST", region: "Global" },
  { id: "t4", hashtag: "#5MinMeals", views: 350000000, growth: 150, category: "Food", relatedCreators: ["4"], peakTime: "12PM GMT", region: "Global" },
  { id: "t5", hashtag: "#TechTok2026", views: 280000000, growth: 125, category: "Tech", relatedCreators: ["5"], peakTime: "3PM EST", region: "US" },
  { id: "t6", hashtag: "#ComedySkit", views: 720000000, growth: 200, category: "Comedy", relatedCreators: ["6"], peakTime: "9PM EST", region: "Global" },
  { id: "t7", hashtag: "#OOTD", views: 450000000, growth: 90, category: "Fashion", relatedCreators: ["1"], peakTime: "11AM EST", region: "Global" },
  { id: "t8", hashtag: "#GamingSetup", views: 310000000, growth: 110, category: "Gaming", relatedCreators: ["5"], peakTime: "4PM EST", region: "US" },
  { id: "t9", hashtag: "#HealthyEating", views: 260000000, growth: 95, category: "Health", relatedCreators: ["2", "4"], peakTime: "8AM EST", region: "Global" },
  { id: "t10", hashtag: "#DanceWithMe", views: 650000000, growth: 275, category: "Dance", relatedCreators: ["3"], peakTime: "7PM KST", region: "Asia" },
];

export function formatNumber(num: number): string {
  if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B";
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
}

export function formatCurrency(num: number): string {
  return "$" + num.toLocaleString();
}
