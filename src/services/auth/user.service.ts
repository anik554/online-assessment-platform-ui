import { UserInfo } from "@/interfaces/auth/user.interface";
import { fetcher } from "@/lib/auth/api";


export const getUsers = () => {
  return fetcher("/users");
};

export const createUser = (data: UserInfo) => {
  return fetcher("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
};