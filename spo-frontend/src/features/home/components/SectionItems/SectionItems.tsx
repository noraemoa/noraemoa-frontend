import CoverCard from '../../../../shared/components/CoverCard/CoverCard'
import MoodIcon from '../../../../shared/components/Mood/MoodIcon'
import { findMood } from '../../../../shared/components/Mood/moods'
import { useTrackInfoStore } from '../../../../shared/components/TrackInfoModal/trackInfoStore'
import ui from '../../../../shared/styles/ui.module.css'
import type { SectionData } from '../../../../types/section'
import { thumbnailSrc } from '../../../../utils/image'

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
            const mood = findMood(item.emotion)
            return (
              <CoverCard
                key={item.id}
                index={index}
                imageUrl={item.imageUrl}
                title={item.name}
                subtitle={`${item.artist} · ${item.username}`}
                badge={
                  mood && (
                    <>
                      <MoodIcon mood={mood} size={13} />
                      {mood.label}
                    </>
                  )
                }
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
