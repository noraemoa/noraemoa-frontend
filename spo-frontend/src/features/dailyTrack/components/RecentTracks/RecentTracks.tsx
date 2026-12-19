import { Link } from 'react-router-dom'
import CoverArt from '../../../../shared/components/CoverArt/CoverArt'
import MoodTag from '../../../../shared/components/Mood/MoodTag'
import { findMood } from '../../../../shared/components/Mood/moods'
import { useTrackInfoStore } from '../../../../shared/components/TrackInfoModal/trackInfoStore'
import type { DailyTrack } from '../../../../types/dailyTrack'
import styles from './RecentTracks.module.css'

export default function RecentTracks({ tracks }: { tracks: DailyTrack[] }) {
  const openInfo = useTrackInfoStore((s) => s.open)

  return (
    <section className={styles.recent}>
      <div className={styles.header}>
        <h2 className={styles.heading}>최근 기록</h2>
        {tracks.length > 0 && (
          <Link to="/today/history" className={styles.more}>
            모두 보기
          </Link>
        )}
      </div>

      <div className={styles.list}>
        {tracks.length === 0 && (
          <p className={styles.empty}>
            아직 기록이 없어요. 오늘의 첫 곡을 남겨보세요.
          </p>
        )}
        {tracks.map((track) => {
          const mood = findMood(track.emotion)
          return (
            <button
              key={track.id}
              type="button"
              className={styles.row}
              onClick={() => openInfo(track)}
            >
              <span className={styles.date}>
                {track.selectedDate.slice(5).replace('-', '.')}
              </span>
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
              {mood && <MoodTag mood={mood} className={styles.mood} />}
            </button>
          )
        })}
      </div>
    </section>
  )
}
