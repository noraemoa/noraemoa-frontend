import {
  getLikedPlaylists,
  getMyPlaylists,
} from '../../playlists/api/PlaylistApi'
import { getLikedTracks } from '../../track/api/TrackApi'
import type { TrackSummary } from '../../../types/track'

export interface ProfileItem {
  id: number
  title: string
  subtitle?: string
  imageUrl: string | null
  // 곡이면 곡 정보를 열고, 없으면 플레이리스트 상세로 간다.
  track?: TrackSummary
}

export interface ProfileSectionConfig {
  id: number
  title: string
  emptyText: string
  fetch: () => Promise<ProfileItem[]>
}

export const profileSections: ProfileSectionConfig[] = [
  {
    id: 1,
    title: '좋아하는 곡',
    emptyText: '마음에 드는 곡에 하트를 눌러보세요.',
    fetch: async () =>
      (await getLikedTracks()).map((t) => ({
        id: t.trackId,
        title: t.name,
        subtitle: t.artist,
        imageUrl: t.imageUrl,
        track: {
          // 응답에 spotifyId 가 없다. 곡 정보 화면에서 곡을 구분하는 데만 쓴다.
          spotifyId: `track-${t.trackId}`,
          name: t.name,
          artist: t.artist,
          album: t.album,
          imageUrl: t.imageUrl,
        },
      })),
  },
  {
    id: 2,
    title: '내 플레이리스트',
    emptyText: '아직 만든 플레이리스트가 없어요.',
    fetch: async () =>
      (await getMyPlaylists()).map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.visibility === 'PUBLIC' ? '공개' : '비공개',
        imageUrl: p.thumbnailUrl,
      })),
  },
  {
    id: 3,
    title: '좋아하는 플레이리스트',
    emptyText: '마음에 드는 플레이리스트에 좋아요를 눌러보세요.',
    fetch: async () =>
      (await getLikedPlaylists()).map((p) => ({
        id: p.playlistId,
        title: p.playlistTitle,
        subtitle: p.username,
        imageUrl: p.thumbnailUrl,
      })),
  },
]
