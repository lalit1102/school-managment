import type { ApiResponse, Role } from "./common.types";
export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role?: Role;
}

export type RegisterRequest = Omit<RegisterPayload, "confirmPassword">;

export interface RegisterResponse {
  success: boolean;
  message: string;
  user: User;
}

export type MeResponse = ApiResponse<{ user: User | null }>;
