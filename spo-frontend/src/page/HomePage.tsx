import { useShell } from '../app/useShell'
import MainHero from '../features/home/components/MainHero/MainHero'
import SectionCard from '../features/home/components/SectionCard/SectionCard'
import { guestSections, sections } from '../features/home/config/section.config'
import { useAuthStore } from '../shared/auth/authStore'
import ui from '../shared/styles/ui.module.css'

export default function HomePage() {
  const { playlistVersion, refreshPlaylists } = useShell()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  return (
    <div className={ui.page}>
      <MainHero onRequestCreated={refreshPlaylists} />
      {(isAuthenticated ? sections : guestSections).map((section) => (
        <SectionCard
          key={section.title}
          section={section}
          playlistVersion={playlistVersion}
        />
      ))}
    </div>
  )
}
