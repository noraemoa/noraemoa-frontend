import { Link } from 'react-router-dom'
import styles from './Logo.module.css'

export default function Logo() {
  return (
    <Link to="/" className={styles.logo}>
      <img src="/favicon.svg" alt="" width={28} height={28} />
      노래모아
    </Link>
  )
}
