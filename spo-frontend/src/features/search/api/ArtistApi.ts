import { api } from "../../../shared/api/client";
import type { Artist } from "../../../types/search";

export async function getArtist(id: string) {
  const res = await api.get<Artist>(`/tracks/artist/${id}`);
  return res.data;
}
