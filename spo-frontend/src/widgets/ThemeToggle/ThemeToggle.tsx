import { LuSnowflake } from 'react-icons/lu'
import { useThemeStore } from '../../shared/theme/themeStore'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
  const isChristmas = useThemeStore((s) => s.theme === 'christmas')
  const toggleTheme = useThemeStore((s) => s.toggleTheme)

  return (
    <button
      type="button"
      className={styles.toggle}
      aria-pressed={isChristmas}
      aria-label="크리스마스 모드"
      onClick={toggleTheme}
    >
      <LuSnowflake size={16} aria-hidden="true" />
      <span className={styles.label}>크리스마스 모드</span>
      <span className={styles.track}>
        <span className={styles.knob} />
      </span>
    </button>
  )
}
