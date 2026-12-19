import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { LuPencil } from 'react-icons/lu'
import { getCurrentStreak } from '../features/dailyTrack/api/DailyTrackApi'
import styles from '../features/profile/components/ProfilePage.module.css'
import ProfileSection from '../features/profile/components/ProfileSection/ProfileSection'
import { profileSections } from '../features/profile/config/profileSection.config'
import { getMyInfo, updateUsername } from '../features/user/api/UserApi'
import { getErrorMessage } from '../shared/api/errorMessage'
import ui from '../shared/styles/ui.module.css'

export default function ProfilePage() {
  const [username, setUsername] = useState('')
  const [draft, setDraft] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [error, setError] = useState('')
  const [streak, setStreak] = useState<number | null>(null)

  useEffect(() => {
    getMyInfo()
      .then((info) => setUsername(info.username))
      .catch(console.error)
    getCurrentStreak()
      .then((res) => setStreak(res.currentStreak))
      .catch(console.error)
  }, [])

  const startEdit = () => {
    setDraft(username)
    setError('')
    setIsEditing(true)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    try {
      setUsername((await updateUsername(draft.trim())).username)
      setIsEditing(false)
    } catch (err) {
      console.error(err)
      setError(getErrorMessage(err, '이름을 바꾸지 못했어요.'))
    }
  }

  return (
    <div className={ui.page}>
      <header className={styles.header}>
        {isEditing ? (
          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className={ui.input}
              aria-label="이름"
              autoFocus
              required
            />
            <button type="submit" className={ui.btnPrimary}>
              저장
            </button>
            <button
              type="button"
              className={ui.btnGhost}
              onClick={() => setIsEditing(false)}
            >
              취소
            </button>
          </form>
        ) : (
          <div className={styles.name}>
            <h1 className={ui.pageTitle}>{username}</h1>
            <button
              type="button"
              className={ui.iconBtn}
              onClick={startEdit}
              aria-label="이름 바꾸기"
            >
              <LuPencil size={17} />
            </button>
          </div>
        )}
        {error && <p className={ui.errorText}>{error}</p>}

        {streak !== null && (
          <Link to="/today" className={styles.streak}>
            {streak > 0
              ? `🔥 오늘의 한 곡 ${streak}일 연속 기록 중`
              : '오늘의 한 곡을 기록해 보세요'}
          </Link>
        )}
      </header>

      {profileSections.map((section) => (
        <ProfileSection key={section.id} section={section} />
      ))}
    </div>
  )
}
