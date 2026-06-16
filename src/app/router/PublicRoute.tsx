import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "@/shared/config/routes";
import { useAuthStore } from "@/features/auth/store/authStore";

export function PublicRoute() {
  const token = useAuthStore((state) => state.token);
  const isAuthenticated = !!token;

  if (isAuthenticated) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <Outlet />;
}
