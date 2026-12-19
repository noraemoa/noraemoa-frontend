import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { SectionData } from '../../../../types/section'
import ui from '../../../../shared/styles/ui.module.css'
import type { SectionConfig } from '../../config/section.config'
import SectionItems from '../SectionItems/SectionItems'

interface SectionCardProps {
  section: SectionConfig
  playlistVersion: number
}

const HOME_ITEM_COUNT = 10

export default function SectionCard({
  section,
  playlistVersion,
}: SectionCardProps) {
  const [data, setData] = useState<SectionData | null>(null)

  useEffect(() => {
    let cancelled = false
    section
      .fetch()
      .then((res) => !cancelled && setData(res))
      .catch(console.error)
    return () => {
      cancelled = true
    }
  }, [section, playlistVersion])

  // 보여줄 게 없는 섹션은 빈 자리를 남기지 않는다.
  if (!data || data.items.length === 0) return null

  return (
    <section className={ui.section}>
      <div className={ui.sectionHeader}>
        <div>
          <h2 className={ui.sectionTitle}>{section.title}</h2>
          <p className={ui.sectionDesc}>{section.description}</p>
        </div>
        <Link to={`/section/${section.id}`} className={ui.moreLink}>
          모두 보기
        </Link>
      </div>
      <SectionItems
        data={data}
        limit={HOME_ITEM_COUNT}
        playlistVersion={playlistVersion}
      />
    </section>
  )
}
