import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CoverArt from '../CoverArt/CoverArt'
import styles from './CoverCard.module.css'

interface CoverCardProps {
  imageUrl?: string | null
  title: string
  subtitle?: ReactNode
  badge?: ReactNode
  // 이동할 주소(to)나 눌렀을 때의 동작(onClick) 중 하나를 준다.
  to?: string
  onClick?: () => void
}

export default function CoverCard({
  imageUrl,
  title,
  subtitle,
  badge,
  to,
  onClick,
}: CoverCardProps) {
  const body = (
    <>
      <span className={styles.art}>
        <CoverArt src={imageUrl} title={title} />
        {badge && <span className={styles.badge}>{badge}</span>}
      </span>
      <span className={styles.title}>{title}</span>
      {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
    </>
  )

  return to ? (
    <Link to={to} className={styles.card}>
      {body}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={styles.card}>
      {body}
    </button>
  )
}
