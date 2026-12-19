import { useEffect, useState } from 'react'
import { LuEllipsis } from 'react-icons/lu'
import type { Source } from '../../../../page/PlaylistDetailPage'
import ActionMenu from '../../../../shared/components/ActionMenu/ActionMenu'
import TrackRatingBtn from '../../../../shared/components/TrackRatingBtn/TrackRatingBtn'
import TrackRow from '../../../../shared/components/TrackRow/TrackRow'
import rowStyles from '../../../../shared/components/TrackRow/TrackRow.module.css'
import ui from '../../../../shared/styles/ui.module.css'
import {
  toTrackSummary,
  type RecommendedTrackItem,
  type Track,
  type TrackSummary,
} from '../../../../types/track'
import { rateTrackByRequest } from '../../../request/api/RequestApi'
import styles from './DetailTrackSection.module.css'

interface DetailTrackSectionProps {
  source: Source
  validId: number
  isOwner: boolean
  // 요청이면 배열, 플레이리스트면 Track
  tracks: Track | RecommendedTrackItem[] | null
  deleteTrack: (trackId: number) => Promise<void>
}

interface Row {
  trackId?: number
  summary: TrackSummary
  liked: boolean
  // 요청에만 있다. 아직 안 줬으면 0.
  rating?: number
}

const toRows = (tracks: DetailTrackSectionProps['tracks']): Row[] => {
  if (!tracks) return []
  if (Array.isArray(tracks)) {
    return tracks.map((t) => ({
      trackId: t.trackId,
      summary: {
        spotifyId: t.spotifyId,
        name: t.trackName,
        artist: t.artistName,
        album: t.albumName,
        imageUrl: t.imageUrl,
        durationMs: t.durationMs,
      },
      liked: t.liked,
      rating: t.rating ?? 0,
    }))
  }
  return tracks.tracks.map(({ track }) => ({
    trackId: track.trackId,
    summary: toTrackSummary(track),
    liked: track.liked,
  }))
}

export default function DetailTrackSection({
  source,
  validId,
  isOwner,
  tracks,
  deleteTrack,
}: DetailTrackSectionProps) {
  const [rows, setRows] = useState<Row[]>(() => toRows(tracks))

  useEffect(() => {
    setRows(toRows(tracks))
  }, [tracks])

  const handleLikeChange = (liked: boolean, spotifyId: string) =>
    setRows((prev) =>
      prev.map((row) =>
        row.summary.spotifyId === spotifyId ? { ...row, liked: !liked } : row
      )
    )

  const handleRateTrack = async (trackId: number, value: number) => {
    try {
      const { rating } = await rateTrackByRequest(validId, trackId, value)
      setRows((prev) =>
        prev.map((row) => (row.trackId === trackId ? { ...row, rating } : row))
      )
    } catch (e) {
      console.error(e)
    }
  }

  if (rows.length === 0) {
    return (
      <div className={`${ui.empty} ${styles.section}`}>
        아직 담긴 곡이 없어요.
      </div>
    )
  }

  return (
    <ul className={`${rowStyles.list} ${styles.section}`}>
      {rows.map(({ trackId, summary, liked, rating }, idx) => (
        <TrackRow
          key={summary.spotifyId}
          index={idx + 1}
          track={summary}
          liked={liked}
          onLikeChange={handleLikeChange}
          rating={
            rating !== undefined &&
            trackId !== undefined && (
              <TrackRatingBtn
                rating={rating}
                onRate={(value) => handleRateTrack(trackId, value)}
              />
            )
          }
          action={
            isOwner &&
            trackId !== undefined && (
              <ActionMenu
                trigger={
                  <button
                    type="button"
                    className={ui.iconBtn}
                    aria-label={`${summary.name} 더보기`}
                  >
                    <LuEllipsis size={20} />
                  </button>
                }
                items={[
                  {
                    key: 'remove',
                    label:
                      source === 'playlist'
                        ? '플레이리스트에서 빼기'
                        : '추천 목록에서 빼기',
                    onSelect: () => {
                      deleteTrack(trackId).catch(console.error)
                    },
                  },
                ]}
              />
            )
          }
        />
      ))}
    </ul>
  )
}
