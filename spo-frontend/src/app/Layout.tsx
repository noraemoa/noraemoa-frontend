import { useCallback, useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import TrackInfoModal from '../shared/components/TrackInfoModal/TrackInfoModal'
import BottomNav from '../widgets/BottomNav/BottomNav'
import Header from '../widgets/Header/Header'
import PlaylistSide from '../widgets/PlaylistSide/PlaylistSide'
import type { ShellContext } from './useShell'
import styles from './Layout.module.css'

export default function Layout() {
  const [playlistVersion, setPlaylistVersion] = useState(0)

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
        <Header refreshPlaylists={refreshPlaylists} />
        <main>
          <Outlet
            context={
              { refreshPlaylists, playlistVersion } satisfies ShellContext
            }
          />
        </main>
      </div>

      <BottomNav />
      <TrackInfoModal />
      <ScrollRestoration />
    </div>
  )
}
