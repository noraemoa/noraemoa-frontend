import { api } from "../../../shared/api/client";
import type { UserResponse } from "../../../types/user";

export async function getMyInfo() {
  const res = await api.get<UserResponse>(`/users/me`);
  return res.data;
}

export async function updateUsername(username: string) {
  const res = await api.patch<UserResponse>(`/users/me/username`, { username });
  return res.data;
}
