import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * PublicRoute / GuestRoute
 * Prevents already authenticated users from accessing guest-only auth pages
 * (e.g., /login, /parent-login, /tutor-register, /forgot-password).
 * Redirects authenticated parents to /parent/dashboard and tutors to /tutor/dashboard.
 */
export default function PublicRoute() {
  const { user, isAuthenticated, authChecking } = useAuth();

  /* While verifying initial auth session, show minimalist loader */
  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Checking session...
          </p>
        </div>
      </div>
    );
  }

  /* Already authenticated users are redirected to their respective dashboard */
  if (isAuthenticated) {
    if (user?.role === "admin") {
      return <Navigate to="/admin/cms" replace />;
    }
    if (user?.role === "parent") {
      return <Navigate to="/parent/dashboard" replace />;
    }
    if (user?.role === "tutor") {
      return <Navigate to="/tutor/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  /* Guest user: allow access to auth page */
  return <Outlet />;
}
