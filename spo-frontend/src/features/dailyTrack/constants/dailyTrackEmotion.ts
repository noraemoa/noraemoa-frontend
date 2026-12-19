import type {
  DailyTrackEmotion,
  DailyTrackEmotionOption,
} from '../../../types/dailyTrack'

export const DAILY_TRACK_EMOTION_OPTIONS: DailyTrackEmotionOption[] = [
  { value: 'HAPPY', label: '행복', emoji: '🙂' },
  { value: 'CALM', label: '차분', emoji: '🍀' },
  { value: 'SAD', label: '우울', emoji: '☁️' },
  { value: 'ENERGETIC', label: '신남', emoji: '🔥' },
  { value: 'LATE_NIGHT', label: '새벽 감성', emoji: '🌙' },
  { value: 'FOCUSED', label: '집중', emoji: '🎧' },
  { value: 'ROMANTIC', label: '설렘', emoji: '💌' },
]

export const findEmotion = (emotion?: DailyTrackEmotion | null) =>
  DAILY_TRACK_EMOTION_OPTIONS.find((e) => e.value === emotion) ?? null
