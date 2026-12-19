import CoverCard from '../../../../shared/components/CoverCard/CoverCard'
import { useTrackInfoStore } from '../../../../shared/components/TrackInfoModal/trackInfoStore'
import ui from '../../../../shared/styles/ui.module.css'
import type { SectionData } from '../../../../types/section'
import { thumbnailSrc } from '../../../../utils/image'
import { findEmotion } from '../../../dailyTrack/constants/dailyTrackEmotion'

interface SectionItemsProps {
  data: SectionData
  limit?: number
  playlistVersion: number
}

export default function SectionItems({
  data,
  limit,
  playlistVersion,
}: SectionItemsProps) {
  const openInfo = useTrackInfoStore((s) => s.open)

  return (
    <div className={ui.grid}>
      {data.kind === 'daily-track'
        ? data.items.slice(0, limit).map((item, index) => {
            const emotion = findEmotion(item.emotion)
            return (
              <CoverCard
                key={item.id}
                index={index}
                imageUrl={item.imageUrl}
                title={item.name}
                subtitle={`${item.artist} · ${item.username}`}
                badge={emotion && `${emotion.emoji} ${emotion.label}`}
                onClick={() => openInfo(item)}
              />
            )
          })
        : data.items
            .slice(0, limit)
            .map((item, index) => (
              <CoverCard
                key={item.id}
                index={index}
                label="PLAYLIST"
                to={`/detail/playlist/${item.id}`}
                imageUrl={thumbnailSrc(item.thumbnailUrl, playlistVersion)}
                title={item.title}
                subtitle={`플레이리스트 · ${item.creator}`}
              />
            ))}
    </div>
  )
}
