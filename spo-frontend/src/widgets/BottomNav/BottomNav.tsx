import { NavLink } from 'react-router-dom'
import { navItems } from '../navItems'
import styles from './BottomNav.module.css'

// 좁은 화면에서 왼쪽 메뉴를 대신한다.
export default function BottomNav() {
  return (
    <nav className={styles.nav} aria-label="주요 메뉴">
      {navItems.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `${styles.item} ${isActive ? styles.active : ''}`
          }
        >
          <Icon size={22} />
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
