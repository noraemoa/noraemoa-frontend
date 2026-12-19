import { useState, type CSSProperties, type ReactNode } from 'react'
import styles from './CoverArt.module.css'

// global.css 의 --cover-1 ~ --cover-6
const TONE_COUNT = 6

const toneOf = (title: string) => {
  let sum = 0
  for (const ch of title) sum += ch.codePointAt(0) ?? 0
  return sum
}

interface CoverArtProps {
  src?: string | null
  title: string
  // 목록에서는 순서를 넘겨 색이 차례로 돌게 한다. 없으면 제목으로 정한다.
  index?: number
  // 표지 위쪽에 놓을 장식
  header?: ReactNode
  // 작은 칸에서는 제목 대신 첫 글자만 보여준다.
  compact?: boolean
  // 120px 이하로 보여줄 때. compact 는 항상 작은 칸으로 본다.
  small?: boolean
  className?: string
}

// 이미지가 없거나 깨지면 제목으로 만든 표지를 보여준다.
export default function CoverArt({
  src,
  title,
  index,
  header,
  compact = false,
  small = compact,
  className = '',
}: CoverArtProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const size = compact ? styles.compact : ''

  if (src && failedSrc !== src) {
    return (
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`${styles.cover} ${size} ${className}`}
        onError={() => setFailedSrc(src)}
      />
    )
  }

  const tone = ((index ?? toneOf(title)) % TONE_COUNT) + 1
  const token = small && tone === 5 ? '--cover-5-small' : `--cover-${tone}`
  const colors = {
    '--cover-bg': `var(${token})`,
    '--cover-ink': `var(${token}-ink)`,
  } as CSSProperties

  return (
    <span
      className={`${styles.cover} ${styles.fallback} ${size} ${className}`}
      style={colors}
      aria-hidden="true"
    >
      {header && <span className={styles.header}>{header}</span>}
      <span className={styles.name}>
        {compact ? [...title.trim()][0] : title}
      </span>
    </span>
  )
}
