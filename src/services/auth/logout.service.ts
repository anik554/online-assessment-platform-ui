import { fetcher } from "@/lib/auth/api";

export const logoutUser = () => {
  return fetcher("/auth/logout", {
    method: "POST",
    body: null,
  });
};
