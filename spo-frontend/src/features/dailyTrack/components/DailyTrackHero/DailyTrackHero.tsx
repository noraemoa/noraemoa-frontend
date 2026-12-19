import { LuPlus } from 'react-icons/lu'
import CoverArt from '../../../../shared/components/CoverArt/CoverArt'
import ExternalLinks from '../../../../shared/components/ExternalLinks/ExternalLinks'
import ui from '../../../../shared/styles/ui.module.css'
import type {
  DailyTrack,
  DailyTrackEmotion,
  DailyTrackEmotionOption,
} from '../../../../types/dailyTrack'
import { DAILY_TRACK_EMOTION_OPTIONS } from '../../constants/dailyTrackEmotion'
import styles from './DailyTrackHero.module.css'

interface DailyTrackHeroProps {
  today: string
  track: DailyTrack | null
  emotion: DailyTrackEmotionOption | null
  onPickEmotion: (emotion: DailyTrackEmotion) => void
  onFindTrack: () => void
}

export default function DailyTrackHero({
  today,
  track,
  emotion,
  onPickEmotion,
  onFindTrack,
}: DailyTrackHeroProps) {
  return (
    <section className={styles.hero}>
      {track ? (
        <div className={styles.cover}>
          <CoverArt src={track.imageUrl} title={track.name} />
        </div>
      ) : (
        <button
          type="button"
          className={`${styles.cover} ${styles.emptyCover}`}
          onClick={onFindTrack}
        >
          <span className={styles.plus}>
            <LuPlus size={26} aria-hidden="true" />
          </span>
          오늘의 곡 고르기
        </button>
      )}

      <div className={styles.info}>
        <p className={styles.date}>{today}</p>
        <h1 className={styles.title}>{track?.name ?? '오늘의 한 곡'}</h1>
        <p className={styles.artist}>
          {track?.artist ?? '오늘을 가장 잘 설명하는 노래를 남겨보세요.'}
        </p>

        {track && (
          <>
            <div className={styles.actions}>
              <ExternalLinks name={track.name} artist={track.artist} />
              <button
                type="button"
                className={ui.btnGhost}
                onClick={onFindTrack}
              >
                다른 곡으로 바꾸기
              </button>
            </div>

            <h2 className={styles.moodTitle}>오늘 기분은 어땠나요?</h2>
            <div className={styles.moods}>
              {DAILY_TRACK_EMOTION_OPTIONS.map((e) => (
                <button
                  key={e.value}
                  type="button"
                  aria-pressed={emotion?.value === e.value}
                  className={`${styles.mood} ${
                    emotion?.value === e.value ? styles.moodActive : ''
                  }`}
                  onClick={() => onPickEmotion(e.value)}
                >
                  <span aria-hidden="true">{e.emoji}</span>
                  {e.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
