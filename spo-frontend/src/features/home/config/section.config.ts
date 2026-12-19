import type { SectionData, SectionItem } from '../../../types/section'
import { getYesterdayDailyTracks } from '../../dailyTrack/api/DailyTrackApi'
import {
  getMyPlaylists,
  getPopularPlaylists,
  getPublicPlaylists,
} from '../../playlists/api/PlaylistApi'

export type SectionConfig = {
  id: number
  title: string
  description: string
  fetch: () => Promise<SectionData>
}

const PAGE_SIZE = 30

const toPlaylists = (
  playlists: {
    id: number
    title: string
    username: string
    thumbnailUrl: string | null
  }[]
): SectionData => ({
  kind: 'playlist',
  items: playlists.map(
    (p): SectionItem => ({
      id: p.id,
      title: p.title,
      creator: p.username,
      thumbnailUrl: p.thumbnailUrl,
    })
  ),
})

// 로그인한 사용자용. id 는 /section/:id 주소에 쓰이고 순서와 같다.
export const sections: SectionConfig[] = [
  {
    id: 1,
    title: '어제 사람들이 고른 한 곡',
    description: '다른 사람들의 하루를 채운 노래예요.',
    fetch: async () => ({
      kind: 'daily-track',
      // 백엔드가 어제 기록 전체를 내려주므로 화면에 쓸 만큼만 자른다.
      items: (await getYesterdayDailyTracks()).slice(0, PAGE_SIZE),
    }),
  },
  {
    id: 2,
    title: '인기 플레이리스트',
    description: '좋아요를 많이 받은 플레이리스트예요.',
    fetch: async () => toPlaylists(await getPopularPlaylists(0, PAGE_SIZE)),
  },
  {
    id: 3,
    title: '내 플레이리스트',
    description: '내가 모아둔 노래들이에요.',
    fetch: async () => toPlaylists(await getMyPlaylists()),
  },
  {
    id: 4,
    title: '둘러보기',
    description: '다른 사람들이 공개한 플레이리스트예요.',
    fetch: async () => toPlaylists(await getPublicPlaylists(0, PAGE_SIZE)),
  },
]

// 비로그인 사용자용. GET /public/playlists 만 부를 수 있다.
export const guestSections: SectionConfig[] = [
  {
    id: 1,
    title: '둘러보기',
    description: '다른 사람들이 공개한 플레이리스트예요.',
    fetch: async () => toPlaylists(await getPublicPlaylists(0, PAGE_SIZE)),
  },
]
