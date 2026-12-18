import axios from "axios";
import { api } from "../../../shared/api/client";
import type { Month } from "../../../types/calendar";
import type {
  DailyTrack,
  DailyTrackEmotion,
  DailyTrackStreak,
  YesterdayDailyTrack,
} from "../../../types/dailyTrack";
import type { TrackCreateRequestDto } from "../../../types/track";

//get
// 오늘 등록한 곡이 없으면 백엔드가 404 를 준다.
export async function getTodayTrack() {
  try {
    const res = await api.get<DailyTrack>(`/daily-tracks/today`);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

export async function getMyDailyTracks() {
  const res = await api.get<DailyTrack[]>(`/users/me/daily-tracks`);
  return res.data;
}

export async function getCurrentStreak() {
  const res = await api.get<DailyTrackStreak>(`/users/me/daily-tracks/streak`);
  return res.data;
}

export async function getMonthlyTracks(year: number, month: Month) {
  const res = await api.get<DailyTrack[]>(`/users/me/daily-tracks/calendar`, {
    params: { year, month },
  });
  return res.data;
}

export async function getYesterdayDailyTracks() {
  const res = await api.get<YesterdayDailyTrack[]>(`/daily-tracks/yesterday`);
  return res.data;
}

//put
export async function saveTodayTrack(dto: TrackCreateRequestDto) {
  const res = await api.put<DailyTrack>(`/daily-tracks/today`, dto);
  return res.data;
}

export async function saveTodayEmotion(emotion: DailyTrackEmotion) {
  const res = await api.put<DailyTrack>(`/daily-tracks/today/emotion`, null, {
    params: { emotion },
  });
  return res.data;
}
