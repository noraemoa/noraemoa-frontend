import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LuPlus } from 'react-icons/lu'
import { getMyPlaylists } from '../../features/playlists/api/PlaylistApi'
import { getMyRequests } from '../../features/request/api/RequestApi'
import { useAuthStore } from '../../shared/auth/authStore'
import CoverArt from '../../shared/components/CoverArt/CoverArt'
import ui from '../../shared/styles/ui.module.css'
import { thumbnailSrc } from '../../utils/image'
import CreateMenu from '../CreateMenu/CreateMenu'
import Logo from '../Logo/Logo'
import { navItems } from '../navItems'
import styles from './PlaylistSide.module.css'

type Kind = 'playlist' | 'request'
type LibraryItem = { id: number; title: string; thumbnailUrl: string | null }

const TABS: { kind: Kind; label: string; empty: string }[] = [
  {
    kind: 'playlist',
    label: '플레이리스트',
    empty: '아직 만든 플레이리스트가 없어요.',
  },
  {
    kind: 'request',
    label: '추천받은 플리',
    empty: '아직 추천받은 플리가 없어요.',
  },
]

interface PlaylistSideProps {
  playlistVersion: number
  refreshPlaylists: () => void
}

export default function PlaylistSide({
  playlistVersion,
  refreshPlaylists,
}: PlaylistSideProps) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  return (
    <aside className={styles.side}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <Logo />
        </div>

        <nav className={styles.nav} aria-label="주요 메뉴">
          {navItems.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.navActive : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {isAuthenticated ? (
          <Library
            playlistVersion={playlistVersion}
            refreshPlaylists={refreshPlaylists}
          />
        ) : (
          <div className={styles.guest}>
            <p>로그인하면 플레이리스트를 만들고 곡을 추천받을 수 있어요.</p>
            <Link to="/login" className={ui.btnGhost}>
              로그인
            </Link>
          </div>
        )}
      </div>
    </aside>
  )
}

function Library({ playlistVersion, refreshPlaylists }: PlaylistSideProps) {
  const [kind, setKind] = useState<Kind>('playlist')
  const [lists, setLists] = useState<Partial<Record<Kind, LibraryItem[]>>>({})

  useEffect(() => {
    let cancelled = false
    const fetchList = async () => {
      try {
        const items: LibraryItem[] =
          kind === 'playlist' ? await getMyPlaylists() : await getMyRequests()
        if (!cancelled) setLists((prev) => ({ ...prev, [kind]: items }))
      } catch (err) {
        console.error(err)
      }
    }
    fetchList()
    return () => {
      cancelled = true
    }
  }, [kind, playlistVersion])

  const tab = TABS.find((t) => t.kind === kind)!
  const items = lists[kind]

  return (
    <section className={styles.library} aria-label="보관함">
      <div className={styles.libraryHeader}>
        <h2 className={styles.libraryTitle}>보관함</h2>
        <CreateMenu
          onCreated={(created) => {
            setKind(created)
            refreshPlaylists()
          }}
          trigger={
            <button type="button" className={ui.iconBtn} aria-label="만들기">
              <LuPlus size={20} />
            </button>
          }
        />
      </div>

      <div className={styles.tabs}>
        {TABS.map((t) => (
          <button
            key={t.kind}
            type="button"
            aria-pressed={kind === t.kind}
            className={`${styles.tab} ${kind === t.kind ? styles.tabActive : ''}`}
            onClick={() => setKind(t.kind)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={styles.list}>
        {items?.length === 0 && <p className={styles.empty}>{tab.empty}</p>}
        {items?.map((item) => (
          <NavLink
            key={item.id}
            to={`/detail/${kind}/${item.id}`}
            className={({ isActive }) =>
              `${styles.item} ${isActive ? styles.itemActive : ''}`
            }
          >
            <CoverArt
              src={thumbnailSrc(item.thumbnailUrl, playlistVersion)}
              title={item.title}
              compact
              className={styles.thumbnail}
            />
            <span>{item.title}</span>
          </NavLink>
        ))}
      </div>
    </section>
  )
}
