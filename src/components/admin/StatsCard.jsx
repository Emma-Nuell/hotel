export default function StatsCard({ title, value, icon: Icon, trend, trendUp }) {
  return (
    <div className="bg-white border border-border rounded-sm p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-accent uppercase tracking-wide text-warm-gray">{title}</p>
          <p className="text-2xl font-bold text-charcoal mt-1">{value}</p>
          {trend && (
            <p className={`text-xs mt-1 ${trendUp ? "text-green-600" : "text-red-500"}`}>
              {trend}
            </p>
          )}
        </div>
        {Icon && (
          <div className="w-9 h-9 bg-emerald-faint rounded-sm flex items-center justify-center">
            <Icon size={18} className="text-emerald-deep" />
          </div>
        )}
      </div>
    </div>
  );
}
