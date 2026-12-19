import MoodIcon from './MoodIcon'
import styles from './MoodTag.module.css'
import type { Mood } from './moods'

// 기록한 무드를 보여주기만 하는 칩
export default function MoodTag({
  mood,
  large = false,
  className = '',
}: {
  mood: Mood
  large?: boolean
  className?: string
}) {
  return (
    <span className={`${styles.tag} ${large ? styles.large : ''} ${className}`}>
      <MoodIcon mood={mood} size={large ? 14 : 13} />
      <span>{mood.label}</span>
    </span>
  )
}
