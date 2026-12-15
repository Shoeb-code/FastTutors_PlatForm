import {Navigate,Outlet,} from "react-router-dom";
import { useAuth }from "../context/AuthContext";
  
  export default function ProtectedRoute({ allowedRoles = [],}) {
    const { user, isAuthenticated, authChecking } = useAuth();

    /* Loader */
    if (authChecking) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
  
          <div className="text-center">
  
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
  
            <p className="mt-4 text-slate-500">
              Checking authentication...
            </p>
          </div>
        </div>
      );
    }
  
    /* Not logged in */
    if (!isAuthenticated) {
        return (
        <Navigate  to="/login" replace />
      );
    }
      
    /* Role check */
  
    if (allowedRoles.length >0 && !allowedRoles.includes(user?.role) ) {
      return (
        <Navigate to="/" replace />
      );
    }
    return ( <Outlet />);
  }