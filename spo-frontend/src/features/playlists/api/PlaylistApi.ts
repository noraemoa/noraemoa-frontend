import { api } from "../../../shared/api/client";
import type {
  LikedPlaylist,
  Page,
  Playlist,
  PlaylistDetails,
  PlaylistLikeStatus,
  PlaylistTrack,
  PopularPlaylist,
  Visibility,
} from "../../../types/playlist";
import type { MyTrack } from "../../../types/search";
import type { TrackCreateRequestDto } from "../../../types/track";

// get
export async function getMyPlaylists() {
  const res = await api.get<PlaylistDetails[]>(`/playlists`);
  return res.data;
}

// 모든 사용자의 공개 플레이리스트. 로그인 없이 부를 수 있는 유일한 조회 API.
export async function getPublicPlaylists(page: number, size: number) {
  const res = await api.get<Page<Playlist>>(`/public/playlists`, {
    params: { page, size },
  });
  return res.data.content;
}

export async function getPlaylistDetails(playlistId: number) {
  const res = await api.get<PlaylistDetails>(`/playlists/${playlistId}`);
  return res.data;
}

export async function getPlaylistTracks(playlistId: number) {
  const res = await api.get<MyTrack[]>(`/playlists/${playlistId}/tracks`);
  return res.data;
}

export async function getLikedPlaylists() {
  const res = await api.get<LikedPlaylist[]>(`/users/me/liked-playlists`);
  return res.data;
}

export async function getPopularPlaylists(page: number, size: number) {
  const res = await api.get<PopularPlaylist[]>(`/playlists/popular`, {
    params: { page, size },
  });
  return res.data;
}

//post
export async function addPlaylist(title: string) {
  const res = await api.post<Playlist>(`/playlists`, { title });
  return res.data;
}

export async function uploadPlaylistThumbnail(playlistId: number, file: File) {
  const form = new FormData();
  form.append("file", file);
  const res = await api.post<Playlist>(
    `/playlists/${playlistId}/thumbnail`,
    form,
  );
  return res.data;
}

export async function addTrackToPlaylist(
  playlistId: number,
  dto: TrackCreateRequestDto,
) {
  const res = await api.post<PlaylistTrack>(
    `/playlists/${playlistId}/tracks`,
    dto,
  );
  return res.data;
}

export async function addPlaylistLike(playlistId: number) {
  const res = await api.post<PlaylistLikeStatus>(
    `/playlists/${playlistId}/likes`,
  );
  return res.data;
}

// delete
export async function deletePlaylist(playlistId: number) {
  await api.delete(`/playlists/${playlistId}`);
}

export async function deleteTrackByPlaylist(
  playlistId: number,
  trackId: number,
) {
  await api.delete(`/playlists/${playlistId}/tracks/${trackId}`);
}

export async function deletePlaylistLike(playlistId: number) {
  await api.delete(`/playlists/${playlistId}/likes`);
}

// patch
export async function updatePlaylistTitle(playlistId: number, title: string) {
  const res = await api.patch<Playlist>(`/playlists/${playlistId}`, { title });
  return res.data;
}

export async function updatePlaylistVisibility(
  playlistId: number,
  visibility: Visibility,
) {
  const res = await api.patch<Playlist>(`/playlists/${playlistId}/visibility`, {
    visibility,
  });
  return res.data;
}
