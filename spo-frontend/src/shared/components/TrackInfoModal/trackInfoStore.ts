import { create } from 'zustand'
import type { TrackSummary } from '../../../types/track'

interface TrackInfoState {
  track: TrackSummary | null
  open: (track: TrackSummary) => void
  close: () => void
}

export const useTrackInfoStore = create<TrackInfoState>((set) => ({
  track: null,
  open: (track) => set({ track }),
  close: () => set({ track: null }),
}))
