import type { Artist } from "./search";

export interface Track {
  tracks: TrackDetails[];
}

export interface TrackDetails {
  track: SpotifyTrack;
  artist?: Artist;
}

export interface SpotifyTrack {
  trackId?: number;
  spotifyId: string;
  name: string;
  artistName: string;
  album: string;
  imageUrl: string;
  durationMs: number;
  liked: boolean;
}

export interface TrackCreateRequestDto {
  spotifyId: string;
  name: string;
  artist?: string;
  album?: string;
  imageUrl?: string;
  durationMs?: number;
}

export interface LikedTrackItem {
  trackId: number;
  name: string;
  artist: string;
  album: string;
  imageUrl: string;
  createdAt: string;
}

export interface TrackLikeStatus {
  trackId: number;
  liked: boolean;
}

// GET /requests/{id}/tracks
export interface RecommendedTrackItem {
  trackId: number;
  spotifyId: string;
  trackName: string;
  artistName: string;
  albumName: string;
  imageUrl: string;
  durationMs: number;
  // 내가 준 별점. 아직 안 줬으면 0.
  rating: number;
  liked: boolean;
}

// 화면에서 곡 하나를 나타내는 공통 모양. 좋아요/추가 요청에도 그대로 보낸다.
export type TrackSummary = TrackCreateRequestDto;

export const toTrackSummary = (track: SpotifyTrack): TrackSummary => ({
  spotifyId: track.spotifyId,
  name: track.name,
  artist: track.artistName,
  album: track.album,
  imageUrl: track.imageUrl,
  durationMs: track.durationMs,
});

// 예전에 저장된 일부 곡은 앨범 칸에 이름 대신 Spotify 앨범 ID(22자)가 들어 있다.
export const albumName = (album?: string | null) =>
  album && !/^[0-9A-Za-z]{22}$/.test(album) ? album : undefined;
