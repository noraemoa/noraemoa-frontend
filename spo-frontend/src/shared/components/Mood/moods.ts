import type { DailyTrackEmotion } from '../../../types/dailyTrack'

export type MoodValue = Exclude<DailyTrackEmotion, 'NONE' | 'FOCUSED'>

export interface Mood {
  value: MoodValue
  label: string
  // 24x24 선 아이콘
  path: string
}

export const MOODS: Mood[] = [
  {
    value: 'HAPPY',
    label: '행복',
    path: 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  },
  {
    value: 'CALM',
    label: '차분',
    path: 'M5 19C5 11 11 6 19 5C19 14 14 19 6 19ZM5 19l7-7',
  },
  {
    value: 'ROMANTIC',
    label: '설렘',
    path: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
  },
  {
    value: 'SAD',
    label: '우울',
    path: 'M7 18h10a4 4 0 0 0 0-8a6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18Z',
  },
  {
    value: 'ENERGETIC',
    label: '신남',
    path: 'M13 2L4 14h7l-1 8l9-12h-7l1-8Z',
  },
  {
    value: 'LATE_NIGHT',
    label: '새벽감성',
    path: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z',
  },
]

// '집중'은 화면에서 고를 수 없게 됐다. 예전 기록은 가장 가까운 '차분'으로 보여준다.
export const findMood = (emotion?: DailyTrackEmotion | null) =>
  MOODS.find((m) => m.value === (emotion === 'FOCUSED' ? 'CALM' : emotion)) ??
  null
