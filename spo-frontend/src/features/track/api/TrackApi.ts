import { api } from "../../../shared/api/client";
import type {
  LikedTrackItem,
  Track,
  TrackCreateRequestDto,
  TrackLikeStatus,
} from "../../../types/track";

export async function searchTrack(query: string) {
  const res = await api.get<Track>(`/tracks/search`, { params: { q: query } });
  return res.data;
}

export async function getLikedTracks() {
  const res = await api.get<LikedTrackItem[]>(`/users/me/liked-tracks`);
  return res.data;
}

export async function addTrackLike(dto: TrackCreateRequestDto) {
  const res = await api.post<TrackLikeStatus>("/tracks/likes", dto);
  return res.data;
}

export async function deleteTrackLike(spotifyId: string) {
  await api.delete(`/tracks/${spotifyId}/likes`);
}
