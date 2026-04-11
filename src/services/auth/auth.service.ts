
import { LoginFormData } from "@/interfaces/auth/user.interface";
import { fetcher } from "@/lib/auth/api";

export const loginUser = (data: LoginFormData) => {
  return fetcher("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
};