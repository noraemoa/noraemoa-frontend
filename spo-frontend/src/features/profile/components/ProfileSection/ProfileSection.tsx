import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ui from '../../../../shared/styles/ui.module.css'
import type {
  ProfileItem,
  ProfileSectionConfig,
} from '../../config/profileSection.config'
import ProfileItems from './ProfileItems'

const PREVIEW_COUNT = 10

export default function ProfileSection({
  section,
}: {
  section: ProfileSectionConfig
}) {
  const [items, setItems] = useState<ProfileItem[] | null>(null)

  useEffect(() => {
    section
      .fetch()
      .then(setItems)
      .catch((e) => {
        console.error(e)
        setItems([])
      })
  }, [section])

  return (
    <section className={ui.section}>
      <div className={ui.sectionHeader}>
        <h2 className={ui.sectionTitle}>{section.title}</h2>
        {items && items.length > PREVIEW_COUNT && (
          <Link to={`/me/${section.id}`} className={ui.moreLink}>
            모두 보기
          </Link>
        )}
      </div>
      {items?.length === 0 && (
        <div className={ui.empty}>{section.emptyText}</div>
      )}
      {items && items.length > 0 && (
        <ProfileItems items={items.slice(0, PREVIEW_COUNT)} />
      )}
    </section>
  )
}
