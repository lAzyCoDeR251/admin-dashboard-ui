const SidebarItem = ({ icon, label, active = false, collapsed = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative
        ${active
          ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30"
          : "text-stone-500 hover:text-stone-800 hover:bg-amber-50"
        }
        ${collapsed ? "justify-center" : ""}
      `}
    >
      <span className={`text-xl flex-shrink-0 ${active ? "text-white" : "text-stone-400 group-hover:text-amber-500"} transition-colors`}>
        {icon}
      </span>

      {!collapsed && (
        <span className={`text-sm font-semibold tracking-wide whitespace-nowrap ${active ? "text-white" : ""}`}>
          {label}
        </span>
      )}

      {active && !collapsed && (
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70" />
      )}

      {/* Tooltip on collapsed */}
      {collapsed && (
        <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-stone-900 text-white text-xs rounded-lg
          opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl">
          {label}
          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-stone-900" />
        </div>
      )}
    </button>
  );
};

export default SidebarItem;