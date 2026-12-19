import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CoverArt from '../CoverArt/CoverArt'
import styles from './CoverCard.module.css'

interface CoverCardProps {
  imageUrl?: string | null
  title: string
  subtitle?: ReactNode
  badge?: ReactNode
  // 이미지가 없는 표지 위쪽에 적을 말과, 색을 정할 목록 순서
  label?: string
  index?: number
  // 이동할 주소(to)나 눌렀을 때의 동작(onClick) 중 하나를 준다.
  to?: string
  onClick?: () => void
}

export default function CoverCard({
  imageUrl,
  title,
  subtitle,
  badge,
  label,
  index,
  to,
  onClick,
}: CoverCardProps) {
  const body = (
    <>
      <span className={styles.art}>
        <CoverArt
          src={imageUrl}
          title={title}
          index={index}
          header={
            <>
              {label && <span className={styles.label}>{label}</span>}
              <svg className={styles.disc} viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="22" cy="22" r="6" fill="currentColor" />
              </svg>
            </>
          }
        />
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
