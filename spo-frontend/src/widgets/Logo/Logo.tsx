import { Link } from 'react-router-dom'
import { useThemeStore } from '../../shared/theme/themeStore'
import styles from './Logo.module.css'

const SYMBOL = {
  lemon: '/symbol-lemon-lp.svg',
  christmas: '/symbol-lemon-slice.svg',
}

export default function Logo() {
  const theme = useThemeStore((s) => s.theme)

  return (
    <Link to="/" className={styles.logo}>
      <img src={SYMBOL[theme]} alt="" width={32} height={32} />
      <span>노래모아</span>
    </Link>
  )
}
