interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: string;
}

export default function StatCard({ title, value, change, changeType = "positive", icon }: StatCardProps) {
  return (
    <div className="bg-dark-card border border-dark-border rounded-2xl p-6 hover:border-primary/30 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={icon} />
          </svg>
        </div>
        {change && (
          <span className={`text-xs font-medium px-2 py-1 rounded-lg ${
            changeType === "positive" ? "bg-success/10 text-success" :
            changeType === "negative" ? "bg-red-500/10 text-red-400" :
            "bg-gray-500/10 text-gray-400"
          }`}>
            {changeType === "positive" ? "+" : changeType === "negative" ? "-" : ""}{change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-white mb-1">{value}</p>
      <p className="text-sm text-text-muted">{title}</p>
    </div>
  );
}
