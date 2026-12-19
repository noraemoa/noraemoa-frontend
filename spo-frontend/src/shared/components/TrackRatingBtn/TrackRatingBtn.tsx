import { useState } from 'react'
import styles from './TrackRatingBtn.module.css'

interface TrackRatingBtnProps {
  rating: number
  onRate: (value: number) => void
}

const STARS = [1, 2, 3, 4, 5]

export default function TrackRatingBtn({
  rating,
  onRate,
}: TrackRatingBtnProps) {
  const [hoveredStar, setHoveredStar] = useState<number | null>(null)
  const shown = hoveredStar ?? rating

  return (
    <div
      className={styles.rating}
      role="group"
      aria-label={rating ? `내 별점 ${rating}점` : '별점 주기'}
      onMouseLeave={() => setHoveredStar(null)}
    >
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          className={`${styles.star} ${shown >= star ? styles.filled : ''}`}
          onMouseEnter={() => setHoveredStar(star)}
          onClick={() => onRate(star)}
          aria-label={`${star}점 주기`}
        >
          ★
        </button>
      ))}
    </div>
  )
}
