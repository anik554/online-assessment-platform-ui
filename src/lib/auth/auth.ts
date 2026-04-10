import { UserRole } from "@/interfaces/auth/user.interface";
import { cookies } from "next/headers";

export type AuthSession = {
  token: string | undefined;
  role: UserRole | undefined;
  isAuthenticated: boolean;
};

export async function getAuthSession(): Promise<AuthSession> {
  const cookieStore = await cookies();

  const token = cookieStore.get("accessToken")?.value;
  const role = cookieStore.get("role")?.value as UserRole | undefined;

  return {
    token,
    role,
    isAuthenticated: !!token && !!role,
  };
}