import { useState } from "react";

const Header = ({ pageTitle, onMenuToggle, onLogout }) => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      return {};
    }
  })();

  const displayName = user?.name || localStorage.getItem("userName") || "Admin User";
  const initials = displayName.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();

  const NOTIFICATIONS = [
    { id: 1, text: "New user registered", time: "2m ago", dot: "bg-amber-400" },
    { id: 2, text: "Monthly report ready", time: "1h ago", dot: "bg-orange-400" },
    { id: 3, text: "Server usage at 80%", time: "3h ago", dot: "bg-red-400" },
  ];

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 px-4 md:px-6 h-16
      bg-white/70 backdrop-blur-2xl border-b border-amber-100/60
      shadow-[0_2px_16px_rgba(120,80,20,0.06)]">

      {/* Mobile hamburger */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center
          text-stone-500 hover:text-amber-500 hover:bg-amber-50 transition-all"
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <rect y="3"  width="18" height="2" rx="1" fill="currentColor"/>
          <rect y="8"  width="14" height="2" rx="1" fill="currentColor"/>
          <rect y="13" width="18" height="2" rx="1" fill="currentColor"/>
        </svg>
      </button>

      {/* Page title */}
      {/* <h1 className="font-black text-black text-lg hidden sm:block" style={{ fontFamily: "'Sora', sans-serif", color: "#000" }}>
        {pageTitle}
      </h1> */}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200
        ${searchFocused
          ? "bg-white border-amber-300 shadow-[0_0_0_3px_rgba(251,191,36,0.15)]"
          : "bg-amber-50/60 border-amber-100"
        }`}>
        <svg className="text-stone-400 w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 20 20">
          <circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="2"/>
          <path d="M14.5 14.5L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          type="text"
          placeholder="Search…"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="bg-transparent outline-none text-sm text-stone-700 placeholder-stone-400 w-36"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        />
      </div>

      {/* Notification bell */}
      <div className="relative">
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="w-9 h-9 rounded-xl flex items-center justify-center
            text-stone-500 hover:text-amber-500 hover:bg-amber-50 transition-all relative"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C8.13 2 5 5.13 5 9v5l-1.71 1.71C3 16 3 16.24 3 16.5c0 .83.67 1.5 1.5 1.5h15c.83 0 1.5-.67 1.5-1.5 0-.26-.1-.51-.29-.71L19 14V9c0-3.87-3.13-7-7-7z" fill="currentColor" opacity=".3"/>
            <path d="M19 14V9c0-3.87-3.13-7-7-7S5 5.13 5 9v5l-1.71 1.71C3 16 3 16.24 3 16.5c0 .83.67 1.5 1.5 1.5h15c.83 0 1.5-.67 1.5-1.5 0-.26-.1-.51-.29-.71L19 14z" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2z" fill="currentColor"/>
          </svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-orange-500 border-2 border-white" />
        </button>

        {notifOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
            <div className="absolute right-0 top-full mt-2 w-72 z-20
              bg-white/90 backdrop-blur-xl border border-amber-100 rounded-2xl
              shadow-[0_8px_32px_rgba(120,80,20,0.15)] overflow-hidden">
              <div className="px-4 py-3 border-b border-amber-50">
                <p className="font-bold text-stone-800 text-sm" style={{ fontFamily: "'Sora', sans-serif" }}>Notifications</p>
              </div>
              {NOTIFICATIONS.map(n => (
                <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-amber-50/60 transition-colors cursor-pointer">
                  <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.dot}`} />
                  <div>
                    <p className="text-sm text-stone-700 font-medium">{n.text}</p>
                    <p className="text-xs text-stone-400 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
              <div className="px-4 py-2.5 border-t border-amber-50 text-center">
                <button className="text-xs font-semibold text-amber-500 hover:text-orange-500 transition-colors">
                  View all notifications
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Avatar + name */}
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500
          flex items-center justify-center shadow-md shadow-amber-300/40 flex-shrink-0">
          <span className="text-white text-xs font-bold" style={{ fontFamily: "'Sora', sans-serif" }}>{initials}</span>
        </div>
        <span className="hidden sm:block text-sm font-semibold text-stone-700 max-w-[100px] truncate"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>
          {displayName}
        </span>
      </div>

      {/* Logout */}
      <button
        onClick={onLogout}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold
          text-stone-500 hover:text-red-500 hover:bg-red-50 transition-all"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <polyline points="16 17 21 12 16 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="21" y1="12" x2="9" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <span className="hidden sm:inline">Logout</span>
      </button>
    </header>
  );
};

export default Header;