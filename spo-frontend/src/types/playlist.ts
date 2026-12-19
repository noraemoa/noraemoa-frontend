export type Visibility = "PRIVATE" | "PUBLIC";

export interface Playlist {
  id: number;
  userId: number;
  username: string;
  code: string | null;
  title: string;
  thumbnailUrl: string | null;
  visibility: Visibility;
}

// GET /playlists, GET /playlists/{id}, GET /public/playlists/me
export interface PlaylistDetails extends Playlist {
  liked: boolean;
}

export interface LikedPlaylist {
  playlistId: number;
  username: string;
  playlistTitle: string;
  thumbnailUrl: string | null;
  createdAt: string;
}

export interface PopularPlaylist {
  id: number;
  userId: number;
  username: string;
  title: string;
  thumbnailUrl: string | null;
  visibility: Visibility;
  likeCount: number;
}

export interface PlaylistTrack {
  id: number;
  playlistId: number;
  trackId: number;
}

export interface PlaylistLikeStatus {
  playlistId: number;
  liked: boolean;
}

// Spring Data Page 응답
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
