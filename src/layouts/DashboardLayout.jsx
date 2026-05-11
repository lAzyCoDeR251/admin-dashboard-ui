import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";

const PAGE_TITLES = {
  dashboard: "Dashboard",
  users: "Users",
  reports: "Reports",
  settings: "Settings",
};

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const activePage = location.pathname.startsWith("/users")
    ? "users"
    : location.pathname.startsWith("/reports")
    ? "reports"
    : location.pathname.startsWith("/settings")
    ? "settings"
    : "dashboard";

  const handleNavigation = (page) => {
    setMobileOpen(false);
    if (page === "dashboard") {
      navigate("/");
    } else {
      navigate(`/${page}`);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userName");
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen flex"
      style={{
        background: "#fdf6ed",
        fontFamily: "'DM Sans', 'Sora', sans-serif",
      }}
    >
      {/* Decorative background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-amber-200/30 blur-3xl" />
        <div className="absolute top-1/2 -right-24 w-80 h-80 rounded-full bg-orange-200/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-amber-100/40 blur-3xl" />
      </div>

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigation}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Header
          pageTitle={PAGE_TITLES[activePage] || "Dashboard"}
          onMenuToggle={() => setMobileOpen(true)}
          onLogout={handleLogout}
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;