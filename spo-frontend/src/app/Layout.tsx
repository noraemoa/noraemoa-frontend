import { useCallback, useRef, useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import TrackInfoModal from '../shared/components/TrackInfoModal/TrackInfoModal'
import { useThemeStore } from '../shared/theme/themeStore'
import BottomNav from '../widgets/BottomNav/BottomNav'
import BulbString from '../widgets/Christmas/BulbString'
import CheckerBand from '../widgets/Christmas/CheckerBand'
import SnowCanvas, {
  type SnowCanvasHandle,
} from '../widgets/Christmas/SnowCanvas'
import Header from '../widgets/Header/Header'
import PlaylistSide from '../widgets/PlaylistSide/PlaylistSide'
import type { ShellContext } from './useShell'
import styles from './Layout.module.css'

export default function Layout() {
  const isChristmas = useThemeStore((s) => s.theme === 'christmas')
  const [playlistVersion, setPlaylistVersion] = useState(0)

  // 눈이 쌓일 요소. 홈만 입력창을 등록하고, 다른 페이지에서는 비어 있다.
  const [snowTarget, setSnowTarget] = useState<HTMLElement | null>(null)
  const snowRef = useRef<SnowCanvasHandle>(null)
  const resetSnowball = useCallback(() => snowRef.current?.resetBall(), [])

  const refreshPlaylists = useCallback(
    () => setPlaylistVersion((v) => v + 1),
    []
  )

  return (
    <div className={styles.shell}>
      <PlaylistSide
        playlistVersion={playlistVersion}
        refreshPlaylists={refreshPlaylists}
      />

      <div className={styles.main}>
        {isChristmas && <BulbString />}
        <Header refreshPlaylists={refreshPlaylists} />
        <main className={styles.content}>
          <Outlet
            context={
              {
                refreshPlaylists,
                playlistVersion,
                setSnowTarget,
                resetSnowball,
              } satisfies ShellContext
            }
          />
        </main>
        {isChristmas ? (
          <CheckerBand />
        ) : (
          <footer className={styles.footer}>노래모아 · AI 음악 추천</footer>
        )}
      </div>

      {isChristmas && <SnowCanvas ref={snowRef} pileTarget={snowTarget} />}
      <BottomNav />
      <TrackInfoModal />
      <ScrollRestoration />
    </div>
  )
}
