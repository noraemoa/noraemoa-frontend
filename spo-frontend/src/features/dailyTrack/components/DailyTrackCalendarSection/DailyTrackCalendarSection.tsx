import { useMemo } from 'react'
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import CoverArt from '../../../../shared/components/CoverArt/CoverArt'
import { useTrackInfoStore } from '../../../../shared/components/TrackInfoModal/trackInfoStore'
import type { Month } from '../../../../types/calendar'
import type { DailyTrack } from '../../../../types/dailyTrack'
import {
  buildCalendarCells,
  formatDateKey,
  getMonthLabel,
  getNextYearMonth,
  getPrevYearMonth,
} from '../../../../utils/date'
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
    <section className={styles.calendar}>
      <div className={styles.header}>
        <h2 className={styles.heading}>
          {yearMonth.year}년 {getMonthLabel(yearMonth.month)}
        </h2>
        <div className={styles.arrows}>
          <button
            type="button"
            onClick={() =>
              setYearMonth(getPrevYearMonth(yearMonth.year, yearMonth.month))
            }
            aria-label="이전 달"
          >
            <LuChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() =>
              setYearMonth(getNextYearMonth(yearMonth.year, yearMonth.month))
            }
            aria-label="다음 달"
          >
            <LuChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={styles.weekdays}>
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className={styles.grid}>
        {cells.map((cell, index) => {
          if (!cell.dateKey) return <div key={`empty-${index}`} />

          const isToday = cell.dateKey === today
          const track = trackMap.get(cell.dateKey)
          if (!track) {
            return (
              <div
                key={cell.dateKey}
                className={`${styles.cell} ${isToday ? styles.today : ''}`}
                aria-current={isToday ? 'date' : undefined}
              >
                {isToday ? (
                  <>
                    <span className={styles.todayNumber}>{cell.dayNumber}</span>
                    <span className={styles.todayLabel}>오늘</span>
                  </>
                ) : (
                  cell.dayNumber
                )}
              </div>
            )
          }

          return (
            <button
              key={cell.dateKey}
              type="button"
              className={`${styles.cell} ${styles.recorded}`}
              onClick={() => openInfo(track)}
              aria-current={isToday ? 'date' : undefined}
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
            </button>
          )
        })}
      </div>
    </section>
  )
}
