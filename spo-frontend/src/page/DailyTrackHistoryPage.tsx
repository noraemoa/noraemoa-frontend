import { useEffect, useState } from 'react'
import { getMyDailyTracks } from '../features/dailyTrack/api/DailyTrackApi'
import CoverCard from '../shared/components/CoverCard/CoverCard'
import MoodIcon from '../shared/components/Mood/MoodIcon'
import { findMood } from '../shared/components/Mood/moods'
import { useTrackInfoStore } from '../shared/components/TrackInfoModal/trackInfoStore'
import ui from '../shared/styles/ui.module.css'
import type { DailyTrack } from '../types/dailyTrack'
import { formatDailyTrackDate } from '../utils/date'

// 오늘의 한 곡 > 최근 기록 > 모두 보기
export default function DailyTrackHistoryPage() {
  const openInfo = useTrackInfoStore((s) => s.open)
  const [tracks, setTracks] = useState<DailyTrack[] | null>(null)

  useEffect(() => {
    getMyDailyTracks()
      .then(setTracks)
      .catch((e) => {
        console.error(e)
        setTracks([])
      })
  }, [])

  return (
    <div className={ui.page}>
      <header className={ui.pageHeader}>
        <h1 className={ui.pageTitle}>오늘의 한 곡 기록</h1>
        <p className={ui.pageDesc}>지금까지 남긴 노래를 모두 모았어요.</p>
      </header>

      {tracks?.length === 0 && (
        <div className={ui.empty}>아직 기록이 없어요.</div>
      )}

      <div className={ui.grid}>
        {tracks?.map((track, index) => {
          const mood = findMood(track.emotion)
          return (
            <CoverCard
              key={track.id}
              index={index}
              imageUrl={track.imageUrl}
              title={track.name}
              subtitle={`${track.artist} · ${formatDailyTrackDate(track.selectedDate)}`}
              badge={
                mood && (
                  <>
                    <MoodIcon mood={mood} size={13} />
                    {mood.label}
                  </>
                )
              }
              onClick={() => openInfo(track)}
            />
          )
        })}
      </div>
    </div>
  )
}
