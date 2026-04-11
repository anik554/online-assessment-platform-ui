export type UserRole = "EMPLOYER" | "CANDIDATE";

export type LoginFormData = {
  email: string;
  password: string;
};

export type RegisterFormData = {
  name: string;
  email: string;
  password: string;
};

export interface UserInfo {
    name: string;
    email:string;
    password?:string;
    isActive?: "ACTIVE" | "INACTIVE" | "BLOCK",
    role: string;
}