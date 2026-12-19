import type { Mood } from './moods'

export default function MoodIcon({
  mood,
  size = 16,
}: {
  mood: Mood
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={mood.path} />
    </svg>
  )
}
