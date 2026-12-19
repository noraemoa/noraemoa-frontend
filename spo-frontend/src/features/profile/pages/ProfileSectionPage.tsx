import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import ui from '../../../shared/styles/ui.module.css'
import ProfileItems from '../components/ProfileSection/ProfileItems'
import {
  profileSections,
  type ProfileItem,
} from '../config/profileSection.config'

export default function ProfileSectionPage() {
  const { id } = useParams()
  const section = profileSections.find((s) => s.id === Number(id))
  const [items, setItems] = useState<ProfileItem[] | null>(null)

  useEffect(() => {
    let cancelled = false
    const fetchData = async () => {
      setItems(null)
      try {
        const res = section ? await section.fetch() : []
        if (!cancelled) setItems(res)
      } catch (error) {
        console.error(error)
        if (!cancelled) setItems([])
      }
    }
    fetchData()
    return () => {
      cancelled = true
    }
  }, [section])

  return (
    <div className={ui.page}>
      <header className={ui.pageHeader}>
        <h1 className={ui.pageTitle}>{section?.title ?? '내 음악'}</h1>
      </header>
      {items?.length === 0 && (
        <div className={ui.empty}>
          {section?.emptyText ?? '아직 보여드릴 게 없어요.'}
        </div>
      )}
      {items && items.length > 0 && <ProfileItems items={items} />}
    </div>
  )
}
