
import { LoginFormData, RegisterFormData } from "@/interfaces/auth/user.interface";
import { fetcher } from "@/lib/auth/api";

export const loginUser = (data: LoginFormData) => {
  return fetcher("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
};

export const registerUser = (data: RegisterFormData) => {
  return fetcher("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
};