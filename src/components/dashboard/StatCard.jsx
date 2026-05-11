const StatCard = ({ title, value, subtitle, icon, gradient, trend, trendUp }) => {
  return (
    <div className={`
      relative overflow-hidden rounded-2xl p-5 
      bg-white/60 backdrop-blur-xl border border-white/80
      shadow-[0_4px_24px_rgba(120,80,20,0.08)]
      hover:shadow-[0_8px_32px_rgba(120,80,20,0.15)]
      hover:-translate-y-1 transition-all duration-300 group cursor-default
    `}>
      {/* Background gradient blob */}
      <div className={`absolute -top-6 -right-6 w-28 h-28 rounded-full blur-2xl opacity-20 ${gradient}`} />

      <div className="relative z-10">
        {/* Icon + trend row */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${gradient} shadow-lg`}>
            {icon}
          </div>

          {trend && (
            <span className={`
              flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full
              ${trendUp
                ? "bg-emerald-50 text-emerald-600"
                : "bg-red-50 text-red-500"
              }
            `}>
              {trendUp ? "▲" : "▼"} {trend}
            </span>
          )}
        </div>

        {/* Value */}
        <p className="text-3xl font-bold text-stone-900 tracking-tight leading-none mb-1"
          style={{ fontFamily: "'Sora', 'DM Sans', sans-serif" }}>
          {value}
        </p>

        {/* Title */}
        <p className="text-sm font-semibold text-stone-700 mb-0.5">{title}</p>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-xs text-stone-400">{subtitle}</p>
        )}
      </div>
    </div>
  );
};

export default StatCard;