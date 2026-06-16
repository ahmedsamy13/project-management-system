import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background  px-4 py-12 sm:px-6 lg:px-8">
      <Outlet />
    </div>
  );
}
