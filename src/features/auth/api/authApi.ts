import { apiClient } from "@/shared/lib";
import type { ApiResponse } from "@/shared/types";
import type { AuthResponse, Login, Register } from "../model";

// ─── API Client Functions ───────────────────────────────────────────

export const authApi = {
  login: (data: Login) =>
    apiClient.post<ApiResponse<AuthResponse>>("/auth/login", data),
  register: (data: Register) =>
    apiClient.post<ApiResponse<AuthResponse>>("/auth/register", data),
};
