import { Navigate, Outlet, useLocation } from "react-router-dom";
import { ROUTES } from "@/shared/config/routes";
import { useAuthStore } from "@/features/auth/store/authStore";

export function ProtectedRoute() {
  const token = useAuthStore((state) => state.token);
  const location = useLocation();
  const isAuthenticated = !!token;

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
}
