import { api } from "../../../shared/api/client";
import type { UserResponse } from "../../../types/user";

// ADMIN 전용
export async function getUsers() {
  const res = await api.get<UserResponse[]>("/users");
  return res.data;
}

// ADMIN 또는 본인
export async function getUser(userId: number) {
  const res = await api.get<UserResponse>(`/users/${userId}`);
  return res.data;
}
