import { api } from "../../../shared/api/client";
import type {
  UserTasteProfileCreateRequest,
  UserTasteProfileResponse,
} from "../../../types/profile";

export async function addTasteProfile(request: UserTasteProfileCreateRequest) {
  const res = await api.post<UserTasteProfileResponse>(
    `/users/me/taste-profile`,
    request,
  );
  return res.data;
}
