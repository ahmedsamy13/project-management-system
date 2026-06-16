import { Outlet } from "react-router-dom";
import { ThemeToggle } from "@/shared/ui";
import { useAuthStore } from "@/features/auth/store/authStore";

export function MainLayout() {
  const { user, logout } = useAuthStore();

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      <header className="flex items-center justify-between border-b bg-white dark:bg-gray-900 dark:border-gray-800 px-6 py-4 shadow-sm">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Enterprise App</h1>
        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-3 mr-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {user.email}
              </span>
              <button
                onClick={logout}
                className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          )}
          <ThemeToggle />
        </div>
      </header>
      <main className="flex-1 p-6">
        <div className="mx-auto max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
