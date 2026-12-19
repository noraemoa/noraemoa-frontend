import RequestPrompt from '../../../request/components/RequestPrompt/RequestPrompt'
import styles from './MainHero.module.css'

export default function MainHero({
  onRequestCreated,
}: {
  onRequestCreated: () => void
}) {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>
        지금 어떤 노래가
        <br />
        필요하세요?
      </h1>
      <p className={styles.description}>
        기분이나 상황을 적으면 어울리는 곡을 골라 플레이리스트로 만들어 드려요.
      </p>
      <RequestPrompt onCreated={onRequestCreated} />
    </section>
  )
}
