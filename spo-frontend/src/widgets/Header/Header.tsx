import { useEffect, useState } from 'react'
import { Link, useMatch, useNavigate } from 'react-router-dom'
import { LuPlus, LuSearch, LuUser } from 'react-icons/lu'
import { logout } from '../../features/auth/api/authApi'
import ActionMenu from '../../shared/components/ActionMenu/ActionMenu'
import { AuthOnly, GuestOnly } from '../../shared/components/AuthVisibility'
import ui from '../../shared/styles/ui.module.css'
import CreateMenu from '../CreateMenu/CreateMenu'
import Logo from '../Logo/Logo'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import styles from './Header.module.css'

export default function Header({
  refreshPlaylists,
}: {
  refreshPlaylists: () => void
}) {
  // 검색 결과 화면에서는 지금 검색어를 입력창에 남겨둔다.
  const keyword = useMatch('/search/:id')?.params.id ?? ''
  const [search, setSearch] = useState(keyword)
  const navigate = useNavigate()

  useEffect(() => {
    setSearch(keyword)
  }, [keyword])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const next = search.trim()
    if (next) navigate(`/search/${encodeURIComponent(next)}`)
  }

  const handleLogout = async () => {
    try {
      await logout()
    } catch (err) {
      console.error(err)
    }
    window.location.href = '/'
  }

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Logo />
      </div>

      <form className={styles.search} role="search" onSubmit={handleSubmit}>
        <LuSearch size={18} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="곡, 아티스트, 앨범 검색"
          aria-label="곡, 아티스트, 앨범 검색"
        />
      </form>

      <div className={styles.actions}>
        <ThemeToggle />
        <AuthOnly>
          <div className={styles.create}>
            <CreateMenu
              onCreated={refreshPlaylists}
              trigger={
                <button
                  type="button"
                  className={ui.iconBtn}
                  aria-label="만들기"
                >
                  <LuPlus size={22} />
                </button>
              }
            />
          </div>
          <ActionMenu
            trigger={
              <button
                type="button"
                className={styles.profile}
                aria-label="내 계정"
              >
                <LuUser size={20} />
              </button>
            }
            items={[
              {
                key: 'profile',
                label: '내 음악',
                onSelect: () => navigate('/profile'),
              },
              { key: 'logout', label: '로그아웃', onSelect: handleLogout },
            ]}
          />
        </AuthOnly>
        <GuestOnly>
          <Link to="/login" className={styles.login}>
            로그인
          </Link>
          <Link to="/signup" className={`${ui.btnPrimary} ${styles.signup}`}>
            회원가입
          </Link>
        </GuestOnly>
      </div>
    </header>
  )
}
