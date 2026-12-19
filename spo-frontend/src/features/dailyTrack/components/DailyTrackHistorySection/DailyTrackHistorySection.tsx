import CoverCard from '../../../../shared/components/CoverCard/CoverCard'
import { useTrackInfoStore } from '../../../../shared/components/TrackInfoModal/trackInfoStore'
import ui from '../../../../shared/styles/ui.module.css'
import type { DailyTrack } from '../../../../types/dailyTrack'
import { formatDailyTrackDate } from '../../../../utils/date'
import { findEmotion } from '../../constants/dailyTrackEmotion'

export default function DailyTrackHistorySection({
  tracks,
}: {
  tracks: DailyTrack[]
}) {
  const openInfo = useTrackInfoStore((s) => s.open)
  if (tracks.length === 0) return null

  return (
    <section className={ui.section}>
      <div className={ui.sectionHeader}>
        <h2 className={ui.sectionTitle}>최근 기록</h2>
      </div>
      <div className={ui.grid}>
        {tracks.map((track, index) => {
          const emotion = findEmotion(track.emotion)
          return (
            <CoverCard
              key={track.id}
              index={index}
              imageUrl={track.imageUrl}
              title={track.name}
              subtitle={`${track.artist} · ${formatDailyTrackDate(track.selectedDate)}`}
              badge={emotion && `${emotion.emoji} ${emotion.label}`}
              onClick={() => openInfo(track)}
            />
          )
        })}
      </div>
    </section>
  )
}
