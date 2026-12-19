import { useShell } from '../../../../app/useShell'
import { useThemeStore } from '../../../../shared/theme/themeStore'
import RequestPrompt from '../../../request/components/RequestPrompt/RequestPrompt'
import ChristmasTree from '../ChristmasTree/ChristmasTree'
import LemonLp from '../LemonLp/LemonLp'
import styles from './MainHero.module.css'

export default function MainHero({
  onRequestCreated,
}: {
  onRequestCreated: () => void
}) {
  const isChristmas = useThemeStore((s) => s.theme === 'christmas')
  const { setSnowTarget, resetSnowball } = useShell()

  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <p className={styles.eyebrow}>
          {isChristmas
            ? 'MERRY CHRISTMAS · 겨울밤의 플레이리스트'
            : 'AI MUSIC PICK · 오늘의 무드'}
        </p>
        <h1 className={styles.title}>
          지금 어떤 노래가
          <br />
          필요하세요?
        </h1>
        <p className={styles.description}>
          기분이나 상황을 적으면 어울리는 곡을 골라 플레이리스트로 만들어
          드려요.
        </p>
        <RequestPrompt onCreated={onRequestCreated} formRef={setSnowTarget} />
        {isChristmas && (
          <div className={styles.snowGuide}>
            <span>
              검색창 위에 눈이 쌓이면 눈덩이를 잡고 좌우로 굴려보세요
            </span>
            <button type="button" onClick={resetSnowball}>
              눈덩이 다시 만들기
            </button>
          </div>
        )}
      </div>
      <div className={styles.art}>
        {isChristmas ? <ChristmasTree /> : <LemonLp />}
      </div>
    </section>
  )
}
