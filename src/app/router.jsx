import { createBrowserRouter } from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import UsersPage from "../pages/UsersPage";
import ComingSoonPage from "../pages/ComingSoonPage";

import ProtectedRoute from "../components/auth/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },

  {
    path: "/",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/users",
    element: (
      <ProtectedRoute>
        <UsersPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/reports",
    element: (
      <ProtectedRoute>
        <ComingSoonPage
          title="Reports"
          description="Report generation is coming soon. Check back later for analytics, charts, and export-ready summaries."
        />
      </ProtectedRoute>
    ),
  },

  {
    path: "/settings",
    element: (
      <ProtectedRoute>
        <ComingSoonPage
          title="Settings"
          description="Settings are under construction. Soon you’ll be able to configure teams, preferences, and access controls."
        />
      </ProtectedRoute>
    ),
  }
]);