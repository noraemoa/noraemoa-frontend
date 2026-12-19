import { useMemo } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import CoverArt from '../../../../shared/components/CoverArt/CoverArt'
import { useTrackInfoStore } from '../../../../shared/components/TrackInfoModal/trackInfoStore'
import ui from '../../../../shared/styles/ui.module.css'
import type { Month } from '../../../../types/calendar'
import type { DailyTrack } from '../../../../types/dailyTrack'
import {
  buildCalendarCells,
  formatDateKey,
  getMonthLabel,
  getNextYearMonth,
  getPrevYearMonth,
} from '../../../../utils/date'
import { findEmotion } from '../../constants/dailyTrackEmotion'
import styles from './DailyTrackCalendarSection.module.css'

interface YearMonth {
  year: number
  month: Month
}

interface DailyTrackCalendarSectionProps {
  monthlyTracks: DailyTrack[]
  yearMonth: YearMonth
  setYearMonth: React.Dispatch<React.SetStateAction<YearMonth>>
}

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

export default function DailyTrackCalendarSection({
  monthlyTracks,
  yearMonth,
  setYearMonth,
}: DailyTrackCalendarSectionProps) {
  const openInfo = useTrackInfoStore((s) => s.open)
  const today = formatDateKey(new Date())

  const cells = useMemo(
    () => buildCalendarCells(yearMonth.year, yearMonth.month),
    [yearMonth]
  )
  const trackMap = useMemo(
    () => new Map(monthlyTracks.map((track) => [track.selectedDate, track])),
    [monthlyTracks]
  )

  return (
    <section className={`${ui.section} ${styles.calendar}`}>
      <div className={ui.sectionHeader}>
        <h2 className={ui.sectionTitle}>
          {yearMonth.year}년 {getMonthLabel(yearMonth.month)}
        </h2>
        <div>
          <button
            type="button"
            className={ui.iconBtn}
            onClick={() =>
              setYearMonth(getPrevYearMonth(yearMonth.year, yearMonth.month))
            }
            aria-label="이전 달"
          >
            <LuChevronLeft size={22} />
          </button>
          <button
            type="button"
            className={ui.iconBtn}
            onClick={() =>
              setYearMonth(getNextYearMonth(yearMonth.year, yearMonth.month))
            }
            aria-label="다음 달"
          >
            <LuChevronRight size={22} />
          </button>
        </div>
      </div>

      <div className={styles.grid}>
        {WEEKDAYS.map((day) => (
          <div key={day} className={styles.weekday}>
            {day}
          </div>
        ))}

        {cells.map((cell, index) => {
          if (!cell.dateKey) return <div key={`empty-${index}`} />

          const track = trackMap.get(cell.dateKey)
          if (!track) {
            const isToday = cell.dateKey === today
            return (
              <div
                key={cell.dateKey}
                className={`${styles.cell} ${isToday ? styles.today : ''}`}
                aria-current={isToday ? 'date' : undefined}
              >
                {isToday ? (
                  <span className={styles.todayNumber}>{cell.dayNumber}</span>
                ) : (
                  cell.dayNumber
                )}
              </div>
            )
          }

          const emotion = findEmotion(track.emotion)
          return (
            <button
              key={cell.dateKey}
              type="button"
              className={`${styles.cell} ${styles.recorded}`}
              onClick={() => openInfo(track)}
              aria-label={`${cell.dateKey} ${track.name}`}
              title={`${track.name} · ${track.artist}`}
            >
              <CoverArt
                src={track.imageUrl}
                title={track.name}
                compact
                className={styles.cover}
              />
              <span className={styles.day}>{cell.dayNumber}</span>
              {emotion && (
                <span className={styles.emotion}>{emotion.emoji}</span>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
