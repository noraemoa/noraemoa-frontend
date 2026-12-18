import type { LikedPlaylist, Playlist } from '../../../types/playlist'
import type { LikedTrackItem } from '../../../types/track'
import {
  getLikedPlaylists,
  getMyPlaylists,
} from '../../playlists/api/PlaylistApi'
import { getLikedTracks } from '../../track/api/TrackApi'

type responseType = LikedTrackItem | Playlist | LikedPlaylist
export type ProfileSectionConfig = {
  id: number
  title: string
  description: string
  kind: string
  fetch: () => Promise<responseType[]>
}

export const profileSections: ProfileSectionConfig[] = [
  {
    id: 1,
    title: '내가 좋아하는 곡',
    description: '자주 다시 듣고 싶은 곡들을 모아봤어요.',
    kind: 'liked-track',
    fetch: getLikedTracks,
  },
  {
    id: 2,
    title: '나의 공개 플레이리스트',
    description: '다른 사람들과 함께 듣고 싶은 플레이리스트예요.',
    kind: 'public-playlist',
    fetch: async () =>
      (await getMyPlaylists()).filter((p) => p.visibility === 'PUBLIC'),
  },
  {
    id: 3,
    title: '내가 좋아하는 플레이리스트',
    description: '마음에 들어 저장해둔 플레이리스트예요.',
    kind: 'liked-playlist',
    fetch: getLikedPlaylists,
  },
]
