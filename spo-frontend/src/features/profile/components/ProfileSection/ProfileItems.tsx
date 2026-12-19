import CoverCard from '../../../../shared/components/CoverCard/CoverCard'
import { useTrackInfoStore } from '../../../../shared/components/TrackInfoModal/trackInfoStore'
import ui from '../../../../shared/styles/ui.module.css'
import { thumbnailSrc } from '../../../../utils/image'
import type { ProfileItem } from '../../config/profileSection.config'

export default function ProfileItems({ items }: { items: ProfileItem[] }) {
  const openInfo = useTrackInfoStore((s) => s.open)

  return (
    <div className={ui.grid}>
      {items.map(({ id, title, subtitle, imageUrl, track }, index) => (
        <CoverCard
          key={id}
          index={index}
          label={track ? undefined : 'PLAYLIST'}
          imageUrl={thumbnailSrc(imageUrl)}
          title={title}
          subtitle={subtitle}
          to={track ? undefined : `/detail/playlist/${id}`}
          onClick={track && (() => openInfo(track))}
        />
      ))}
    </div>
  )
}
