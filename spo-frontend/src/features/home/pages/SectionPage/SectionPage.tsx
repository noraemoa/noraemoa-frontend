import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useShell } from '../../../../app/useShell'
import { useAuthStore } from '../../../../shared/auth/authStore'
import ui from '../../../../shared/styles/ui.module.css'
import type { SectionData } from '../../../../types/section'
import SectionItems from '../../components/SectionItems/SectionItems'
import { guestSections, sections } from '../../config/section.config'

export default function SectionPage() {
  const { playlistVersion } = useShell()
  const { id } = useParams()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const section = (isAuthenticated ? sections : guestSections).find(
    (s) => s.id === Number(id)
  )

  const [data, setData] = useState<SectionData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const fetchData = async () => {
      setIsLoading(true)
      setData(null)
      try {
        const res = section ? await section.fetch() : null
        if (!cancelled) setData(res)
      } catch (error) {
        console.error(error)
      } finally {
        if (!cancelled) setIsLoading(false)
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
        <h1 className={ui.pageTitle}>{section?.title ?? '플레이리스트'}</h1>
        <p className={ui.pageDesc}>{section?.description}</p>
      </header>

      {isLoading ? null : data && data.items.length > 0 ? (
        <SectionItems data={data} playlistVersion={playlistVersion} />
      ) : (
        <div className={ui.empty}>아직 보여드릴 게 없어요.</div>
      )}
    </div>
  )
}
