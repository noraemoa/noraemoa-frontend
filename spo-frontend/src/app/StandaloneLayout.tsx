import { Outlet } from 'react-router-dom'
import { useThemeStore } from '../shared/theme/themeStore'
import BulbString from '../widgets/Christmas/BulbString'
import CheckerBand from '../widgets/Christmas/CheckerBand'
import SnowCanvas from '../widgets/Christmas/SnowCanvas'
import styles from './StandaloneLayout.module.css'

// 사이드바와 헤더가 없는 화면(로그인, 밸런스 게임 등)용
export default function StandaloneLayout() {
  const isChristmas = useThemeStore((s) => s.theme === 'christmas')

  return (
    <div className={styles.shell}>
      {isChristmas && <BulbString />}
      <Outlet />
      {isChristmas && (
        <>
          <CheckerBand />
          <SnowCanvas />
        </>
      )}
    </div>
  )
}
