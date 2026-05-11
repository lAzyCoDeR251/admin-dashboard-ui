import { useState } from "react";
import SidebarItem from "./SidebarItem";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "⊞" },
  { id: "users", label: "Users", icon: "👥" },
  { id: "reports", label: "Reports", icon: "📊" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

const Sidebar = ({
  activePage,
  onNavigate,
  mobileOpen,
  onMobileClose,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onMobileClose}
          className="
            fixed inset-0 z-30 lg:hidden
            bg-black/30 backdrop-blur-sm
          "
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-40 h-screen
          bg-white/75 backdrop-blur-2xl
          border-r border-white/30
          shadow-[0_10px_40px_rgba(0,0,0,0.08)]
          
          flex flex-col
          transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
          
          ${collapsed ? "w-[78px]" : "w-64"}
          ${mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Logo */}
        <div
          className={`
            flex items-center
            h-20 border-b border-stone-200/60
            transition-all duration-300
            ${collapsed ? "justify-center px-2" : "px-5 gap-3"}
          `}
        >
          <div
            className="
              w-10 h-10 rounded-2xl
              bg-gradient-to-br from-amber-400 to-orange-500
              flex items-center justify-center
              shadow-lg shadow-amber-400/30
              flex-shrink-0
            "
          >
            <span className="text-white font-black text-sm">
              A
            </span>
          </div>

          {/* Smooth Fade Text */}
          <div
            className={`
              overflow-hidden transition-all duration-200
              ${collapsed
                ? "w-0 opacity-0"
                : "w-auto opacity-100"}
            `}
          >
            <p className="font-bold text-stone-800 text-base whitespace-nowrap">
              Aurelius
            </p>

            <p className="text-[10px] uppercase tracking-[0.2em] text-amber-500 font-semibold">
              Admin
            </p>
          </div>
        </div>

        {/* Nav */}
        <nav
          className="
            flex-1 px-3 py-4
            flex flex-col gap-1
            overflow-y-auto
            scrollbar-none
          "
        >
          {NAV_ITEMS.map((item) => (
            <SidebarItem
              key={item.id}
              icon={item.icon}
              label={item.label}
              active={activePage === item.id}
              collapsed={collapsed}
              onClick={() => {
                onNavigate(item.id);
                onMobileClose?.();
              }}
            />
          ))}
        </nav>

        {/* Collapse Button */}
        <div className="p-3 hidden lg:block">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="
              w-full h-11 rounded-2xl
              flex items-center justify-center gap-2
              
              text-stone-500
              hover:text-amber-500
              hover:bg-amber-50/80
              
              transition-all duration-300
            "
          >
            <span
              className={`
                text-sm transition-transform duration-300
                ${collapsed ? "rotate-180" : ""}
              `}
            >
              ◀
            </span>

            <span
              className={`
                overflow-hidden whitespace-nowrap
                transition-all duration-200
                ${collapsed
                  ? "max-w-0 opacity-0"
                  : "max-w-[120px] opacity-100"}
              `}
            >
              Collapse
            </span>
          </button>
        </div>
      </aside>

      {/* Desktop Spacer */}
      <div
        className={`
          hidden lg:block
          transition-all duration-300
          ${collapsed ? "w-[78px]" : "w-64"}
        `}
      />
    </>
  );
};

export default Sidebar;