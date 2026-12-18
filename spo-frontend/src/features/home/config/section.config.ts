import type { YesterdayDailyTrack } from "../../../types/dailyTrack";
import type { SectionItem } from "../../../types/section";
import { getYesterdayDailyTracks } from "../../dailyTrack/api/DailyTrackApi";
import {
  getMyPlaylists,
  getPopularPlaylists,
  getPublicPlaylists,
} from "../../playlists/api/PlaylistApi";

export type SectionConfig = {
  id: number;
  title: string;
  description: string;
  kind: string;
  fetch: () => Promise<(SectionItem | YesterdayDailyTrack)[]>;
};

const toSectionItem = (p: {
  id: number;
  title: string;
  username: string;
  thumbnailUrl: string | null;
}): SectionItem => ({
  id: p.id,
  title: p.title,
  creator: p.username,
  thumbnailUrl: p.thumbnailUrl,
});

const fetchPopular = async () =>
  (await getPopularPlaylists(0, 10)).map(toSectionItem);
const fetchPublic = async () =>
  (await getPublicPlaylists(0, 10)).map(toSectionItem);

// 로그인한 사용자용
export const sections: SectionConfig[] = [
  {
    id: 1,
    title: "어제 사람들은 이런 곡을 들었어요",
    description: "어제 다른 사람들의 하루를 채웠던 노래들이에요.",
    kind: "daily-track",
    // 백엔드가 어제 기록 전체를 내려주므로 화면에 쓸 만큼만 자른다.
    fetch: async () => (await getYesterdayDailyTracks()).slice(0, 10),
  },
  {
    id: 2,
    title: "인기 플레이리스트",
    description: "지금 많은 사람들이 좋아하는 플레이리스트예요.",
    kind: "auth-public-playlist",
    fetch: fetchPopular,
  },
  {
    id: 3,
    title: "내 플레이리스트",
    description: "내가 모아둔 플레이리스트를 다시 들어보세요.",
    kind: "playlist",
    fetch: async () => (await getMyPlaylists()).map(toSectionItem).slice(0, 10),
  },
  {
    id: 4,
    title: "인기 아티스트",
    description: "요즘 많은 사람들이 듣고 있는 아티스트들이에요.",
    kind: "playlist",
    fetch: fetchPopular,
  },
  {
    id: 5,
    title: "수요일 오후는 어떠신가요",
    description: "수요일 오후에 어울리는 플레이리스트를 준비했어요.",
    kind: "playlist",
    fetch: fetchPublic,
  },
  {
    id: 6,
    title: "추천 차트",
    description: "지금 추천하고 싶은 음악들을 소개합니다.",
    kind: "playlist",
    fetch: fetchPublic,
  },
];

// 비로그인 사용자용. GET /public/playlists 만 부를 수 있다.
export const guestSections: SectionConfig[] = [
  {
    id: 1,
    title: "인기 아티스트",
    description: "요즘 많은 사람들이 듣고 있는 아티스트들이에요.",
    kind: "playlist",
    fetch: fetchPublic,
  },
  {
    id: 2,
    title: "수요일 오후는 어떠신가요",
    description: "수요일 오후에 어울리는 플레이리스트를 준비했어요.",
    kind: "playlist",
    fetch: fetchPublic,
  },
  {
    id: 3,
    title: "추천 차트",
    description: "지금 추천하고 싶은 음악들을 소개합니다.",
    kind: "playlist",
    fetch: fetchPublic,
  },
];
