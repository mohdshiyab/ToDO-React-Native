import { api } from "./api";
import { User } from "../types";

interface AuthResult {
  user: User;
  token: string;
}

export const registerRequest = async (name: string, email: string, password: string): Promise<AuthResult> => {
  const res = await api.post("/auth/register", { name, email, password });
  return res.data.data;
};

export const loginRequest = async (email: string, password: string): Promise<AuthResult> => {
  const res = await api.post("/auth/login", { email, password });
  return res.data.data;
};

export const meRequest = async (): Promise<User> => {
  const res = await api.get("/auth/me");
  return res.data.data.user;
};
