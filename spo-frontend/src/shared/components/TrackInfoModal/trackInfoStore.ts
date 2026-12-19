import { create } from 'zustand'
import type { DailyTrackEmotion } from '../../../types/dailyTrack'
import type { TrackSummary } from '../../../types/track'

// 오늘의 한 곡으로 남긴 곡이면 날짜와 무드도 함께 보여준다.
export type TrackInfoItem = TrackSummary & {
  selectedDate?: string
  emotion?: DailyTrackEmotion
}

interface TrackInfoState {
  track: TrackInfoItem | null
  open: (track: TrackInfoItem) => void
  close: () => void
}

export const useTrackInfoStore = create<TrackInfoState>((set) => ({
  track: null,
  open: (track) => set({ track }),
  close: () => set({ track: null }),
}))
