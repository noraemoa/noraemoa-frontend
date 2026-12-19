import type { ReactNode } from 'react'
import { albumName, type TrackSummary } from '../../../types/track'
import { formatDuration } from '../../../utils/time'
import CoverArt from '../CoverArt/CoverArt'
import ExternalLinks from '../ExternalLinks/ExternalLinks'
import TrackLikeBtn from '../TrackLikeBtn'
import { useTrackInfoStore } from '../TrackInfoModal/trackInfoStore'
import styles from './TrackRow.module.css'

interface TrackRowProps {
  track: TrackSummary
  index?: number
  liked?: boolean
  // 주면 좋아요 버튼이 보인다.
  onLikeChange?: (liked: boolean, spotifyId: string) => void
  rating?: ReactNode
  action?: ReactNode
}

export default function TrackRow({
  track,
  index,
  liked = false,
  onLikeChange,
  rating,
  action,
}: TrackRowProps) {
  const openInfo = useTrackInfoStore((s) => s.open)

  return (
    <li className={styles.row}>
      {index !== undefined && <span className={styles.index}>{index}</span>}

      <button
        type="button"
        className={styles.main}
        onClick={() => openInfo(track)}
        aria-label={`${track.name} 곡 정보`}
      >
        <CoverArt
          src={track.imageUrl}
          title={track.name}
          compact
          className={styles.cover}
        />
        <span className={styles.text}>
          <span className={styles.name}>{track.name}</span>
          <span className={styles.artist}>{track.artist}</span>
        </span>
      </button>

      <span className={styles.album}>{albumName(track.album)}</span>
      {rating && <div className={styles.rating}>{rating}</div>}
      <span className={styles.duration}>
        {formatDuration(track.durationMs)}
      </span>

      <div className={styles.actions}>
        <ExternalLinks name={track.name} artist={track.artist} />
        {onLikeChange && (
          <TrackLikeBtn
            isLike={liked}
            trackDto={track}
            handleSetLocalTracks={onLikeChange}
          />
        )}
        {action}
      </div>
    </li>
  )
}
