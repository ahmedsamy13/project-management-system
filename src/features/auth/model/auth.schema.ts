import z from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const registerSchema = z.object({
  companyName: z.string(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  password: z.string(),
});
// ─── API Response Types ─────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  tenantId: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
// ─── Derived Types ──────────────────────────────────────────────────
export type Login = z.infer<typeof loginSchema>;
export type Register = z.infer<typeof registerSchema>;
