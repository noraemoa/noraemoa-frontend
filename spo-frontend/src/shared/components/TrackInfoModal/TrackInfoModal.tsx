import { useEffect, useState } from 'react'
import ReactModal from 'react-modal'
import { LuX } from 'react-icons/lu'
import { findTrackMetadata, type TrackMetadata } from '../../api/itunes'
import { albumName, type TrackSummary } from '../../../types/track'
import { formatDuration } from '../../../utils/time'
import CoverArt from '../CoverArt/CoverArt'
import ExternalLinks from '../ExternalLinks/ExternalLinks'
import ui from '../../styles/ui.module.css'
import styles from './TrackInfoModal.module.css'
import { useTrackInfoStore } from './trackInfoStore'

export default function TrackInfoModal() {
  const track = useTrackInfoStore((s) => s.track)
  const close = useTrackInfoStore((s) => s.close)

  return (
    <ReactModal
      isOpen={track !== null}
      onRequestClose={close}
      className={`${ui.modal} ${styles.modal}`}
      overlayClassName={ui.overlay}
      ariaHideApp={false}
      contentLabel="곡 정보"
    >
      {track && (
        <TrackInfo key={track.spotifyId} track={track} onClose={close} />
      )}
    </ReactModal>
  )
}

function TrackInfo({
  track,
  onClose,
}: {
  track: TrackSummary
  onClose: () => void
}) {
  const [metadata, setMetadata] = useState<TrackMetadata | null>(null)
  const [status, setStatus] = useState<'loading' | 'done' | 'error'>('loading')

  useEffect(() => {
    const controller = new AbortController()
    findTrackMetadata(track, controller.signal)
      .then((data) => {
        if (controller.signal.aborted) return
        setMetadata(data)
        setStatus('done')
      })
      .catch((e) => {
        if (controller.signal.aborted) return
        console.error(e)
        setStatus('error')
      })
    return () => controller.abort()
  }, [track])

  const pending = status === 'loading' ? '불러오는 중' : null
  const durationMs = track.durationMs ?? metadata?.durationMs
  const rows = [
    {
      label: '앨범',
      value: metadata?.album ?? albumName(track.album) ?? pending,
    },
    { label: '장르', value: metadata?.genre ?? pending },
    {
      label: '발매일',
      value:
        metadata?.releaseDate?.slice(0, 10).replaceAll('-', '.') ?? pending,
    },
    { label: '길이', value: durationMs ? formatDuration(durationMs) : pending },
  ].filter((row) => row.value)

  return (
    <div className={styles.layout}>
      <button
        type="button"
        className={`${ui.iconBtn} ${styles.close}`}
        onClick={onClose}
        aria-label="닫기"
      >
        <LuX size={20} />
      </button>

      <CoverArt
        src={track.imageUrl || metadata?.artworkUrl}
        title={track.name}
        className={styles.cover}
      />

      <div className={styles.info}>
        <h2 className={styles.name}>{track.name}</h2>
        {metadata?.artistUrl ? (
          <a
            href={metadata.artistUrl}
            target="_blank"
            rel="noreferrer"
            className={`${styles.artist} ${styles.artistLink}`}
            title="Apple Music에서 아티스트 보기"
          >
            {track.artist}
          </a>
        ) : (
          <p className={styles.artist}>{track.artist}</p>
        )}

        <dl className={styles.details}>
          {rows.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>

        <ExternalLinks
          name={track.name}
          artist={track.artist}
          appleUrl={metadata?.trackUrl}
          variant="button"
        />

        <p className={styles.source}>
          {metadata
            ? '앨범, 장르, 발매일은 Apple이 제공한 정보예요.'
            : status === 'done'
              ? '이 곡의 상세 정보는 아직 찾지 못했어요.'
              : status === 'error'
                ? '상세 정보를 불러오지 못했어요.'
                : ''}
        </p>
      </div>
    </div>
  )
}
