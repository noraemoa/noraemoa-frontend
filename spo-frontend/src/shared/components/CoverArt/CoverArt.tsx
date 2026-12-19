import { useState } from 'react'
import styles from './CoverArt.module.css'

const TONES = ['#ffeaa0', '#d5e8d0', '#d3e2f4', '#f6d8d2', '#e3dbf2', '#d6e9e6']

const toneOf = (title: string) => {
  let sum = 0
  for (const ch of title) sum += ch.codePointAt(0) ?? 0
  return TONES[sum % TONES.length]
}

interface CoverArtProps {
  src?: string | null
  title: string
  // 작은 칸에서는 제목 대신 첫 글자만 보여준다.
  compact?: boolean
  className?: string
}

// 이미지가 없거나 깨지면 제목으로 만든 표지를 보여준다.
export default function CoverArt({
  src,
  title,
  compact = false,
  className = '',
}: CoverArtProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  if (src && failedSrc !== src) {
    return (
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`${styles.cover} ${className}`}
        onError={() => setFailedSrc(src)}
      />
    )
  }

  return (
    <span
      className={`${styles.cover} ${styles.fallback} ${compact ? styles.compact : ''} ${className}`}
      style={{ backgroundColor: toneOf(title) }}
      aria-hidden="true"
    >
      <span>{compact ? [...title.trim()][0] : title}</span>
    </span>
  )
}
