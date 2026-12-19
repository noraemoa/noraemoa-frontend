import { LuPlus } from 'react-icons/lu'
import CoverArt from '../../../../shared/components/CoverArt/CoverArt'
import ExternalLinks from '../../../../shared/components/ExternalLinks/ExternalLinks'
import MoodIcon from '../../../../shared/components/Mood/MoodIcon'
import { MOODS, type Mood } from '../../../../shared/components/Mood/moods'
import ui from '../../../../shared/styles/ui.module.css'
import type { DailyTrack, DailyTrackEmotion } from '../../../../types/dailyTrack'
import { getWeekday } from '../../../../utils/date'
import styles from './DailyTrackHero.module.css'

interface DailyTrackHeroProps {
  today: string
  track: DailyTrack | null
  mood: Mood | null
  onPickEmotion: (emotion: DailyTrackEmotion) => void
  onFindTrack: () => void
}

export default function DailyTrackHero({
  today,
  track,
  mood,
  onPickEmotion,
  onFindTrack,
}: DailyTrackHeroProps) {
  return (
    <section className={styles.hero}>
      {track ? (
        <CoverArt
          src={track.imageUrl}
          title={track.name}
          className={styles.card}
        />
      ) : (
        <button
          type="button"
          className={`${styles.card} ${styles.emptyCard}`}
          onClick={onFindTrack}
        >
          <span className={styles.plus}>
            <LuPlus size={26} aria-hidden="true" />
          </span>
          <span className={styles.emptyTitle}>오늘의 곡 고르기</span>
          <span className={styles.emptyHint}>
            곡을 고르고 오늘의 무드도 남겨보세요
          </span>
        </button>
      )}

      <div className={styles.info}>
        <p className={styles.eyebrow}>
          TODAY&apos;S TRACK · {today} {getWeekday(today)}
        </p>
        <h1 className={`${styles.title} ${track ? styles.trackTitle : ''}`}>
          {track?.name ?? '오늘의 한 곡'}
        </h1>
        <p className={styles.description}>
          {track?.artist ?? '오늘을 가장 잘 설명하는 노래를 남겨보세요.'}
        </p>

        {track && (
          <div className={styles.actions}>
            <ExternalLinks name={track.name} artist={track.artist} />
            <button type="button" className={ui.btnGhost} onClick={onFindTrack}>
              다른 곡으로 바꾸기
            </button>
          </div>
        )}

        <div className={styles.moodArea}>
          <h2 className={styles.moodTitle}>오늘의 무드</h2>
          <div className={styles.moods}>
            {MOODS.map((m) => (
              <button
                key={m.value}
                type="button"
                aria-pressed={mood?.value === m.value}
                className={styles.mood}
                onClick={() => onPickEmotion(m.value)}
              >
                <MoodIcon mood={m} />
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
