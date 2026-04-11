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

  if (!token) {
    return {
      token: undefined,
      role: undefined,
      isAuthenticated: false,
    };
  }

  try {
    const payload = JSON.parse(
      Buffer.from(token.split(".")[1], "base64").toString()
    );

    const role = payload.role as UserRole | undefined;

    return {
      token,
      role,
      isAuthenticated: !!role,
    };
  } catch (error) {
    console.error("Failed to decode token", error);
    return {
      token,
      role: undefined,
      isAuthenticated: false,
    };
  }
}