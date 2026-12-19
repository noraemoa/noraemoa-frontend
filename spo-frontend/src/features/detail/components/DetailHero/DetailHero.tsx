import { useEffect, useState, type ReactNode } from 'react'
import type { Detail, Source } from '../../../../page/PlaylistDetailPage'
import CoverArt from '../../../../shared/components/CoverArt/CoverArt'
import PlaylistLikeBtn from '../../../../shared/components/PlaylistLikeBtn/PlaylistLikeBtn'
import styles from './DetailHero.module.css'

interface DetailHeroProps {
  playlistId: number
  imageUrl: string | null
  onEditClick?: () => void
  source: Source
  detail: Detail
  trackCount: number
  moreSlot?: ReactNode
}

export default function DetailHero({
  playlistId,
  imageUrl,
  onEditClick,
  source,
  detail,
  trackCount,
  moreSlot,
}: DetailHeroProps) {
  const [liked, setLiked] = useState(detail.liked ?? false)
  useEffect(() => {
    setLiked(detail.liked ?? false)
  }, [detail])

  const kind =
    source === 'request'
      ? '추천받은 플리'
      : detail.visibility === 'PRIVATE'
        ? '비공개 플레이리스트'
        : '플레이리스트'
  const cover = (
    <CoverArt src={imageUrl} title={detail.title} className={styles.image} />
  )

  return (
    <header className={styles.hero}>
      {onEditClick ? (
        <button
          type="button"
          className={styles.cover}
          onClick={onEditClick}
          aria-label="표지와 제목 수정"
        >
          {cover}
          <span className={styles.coverHint}>수정</span>
        </button>
      ) : (
        <div className={styles.cover}>{cover}</div>
      )}

      <div className={styles.info}>
        <p className={styles.kind}>{kind}</p>
        <h1 className={styles.title}>{detail.title}</h1>
        <p className={styles.meta}>
          {detail.username} · {trackCount}곡
        </p>
        <div className={styles.actions}>
          {/* 좋아요는 공개 플레이리스트에만 할 수 있다. 취소는 항상 가능하다. */}
          {source === 'playlist' &&
            (detail.visibility === 'PUBLIC' || liked) && (
              <PlaylistLikeBtn
                isLike={liked}
                playlistId={playlistId}
                setLiked={setLiked}
              />
            )}
          {moreSlot}
        </div>
      </div>
    </header>
  )
}
