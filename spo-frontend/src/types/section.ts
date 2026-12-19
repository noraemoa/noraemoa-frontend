import type { YesterdayDailyTrack } from './dailyTrack'

export interface SectionItem {
  id: number
  creator: string
  thumbnailUrl?: string | null
  title: string
}

export type SectionData =
  | { kind: 'daily-track'; items: YesterdayDailyTrack[] }
  | { kind: 'playlist'; items: SectionItem[] }
