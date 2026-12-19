import { useCallback, useEffect, useState } from 'react'
import type { DailyTrack, DailyTrackEmotion } from '../types/dailyTrack'
import {
  getCurrentStreak,
  getMonthlyTracks,
  getMyDailyTracks,
  getTodayTrack,
  saveTodayEmotion,
  saveTodayTrack,
} from '../features/dailyTrack/api/DailyTrackApi'
import type { TrackCreateRequestDto } from '../types/track'
import {
  buildCalendarCells,
  getTodayDate,
  getYearMonth,
} from '../utils/date'
import DailyTrackHero from '../features/dailyTrack/components/DailyTrackHero/DailyTrackHero'
import RecentTracks from '../features/dailyTrack/components/RecentTracks/RecentTracks'
import { findMood, type Mood } from '../shared/components/Mood/moods'
import DailyTrackCalendarSection from '../features/dailyTrack/components/DailyTrackCalendarSection/DailyTrackCalendarSection'
import axios from 'axios'
import { LuPlus } from 'react-icons/lu'
import TrackSearchPanel from '../features/search/components/TrackSearchPanel'
import { useTrackSearch } from '../features/search/hooks/useTrackSearch'
import Toast from '../shared/components/Toast/Toast'
import { useToast } from '../shared/components/Toast/useToast'
import ui from '../shared/styles/ui.module.css'
import styles from './DailyTrackPage.module.css'

export default function DailyTrackPage() {
  const [currentDate, setCurrentDate] = useState(getTodayDate())
  const [todayTrack, setTodayTrack] = useState<DailyTrack | null>(null)
  const [myDailyTracks, setMyDailyTracks] = useState<DailyTrack[]>([])
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null)
  const [yearMonth, setYearMonth] = useState(getYearMonth())
  const [myMonthlyTracks, setMyMonthlyTracks] = useState<DailyTrack[]>([])
  const { toastMessage, showToast } = useToast()
  const searchState = useTrackSearch()

  const fetchTracks = useCallback(async () => {
    try {
      const [todayTrackData, myDailyTracksData] = await Promise.all([
        getTodayTrack(),
        getMyDailyTracks(),
      ])
      setTodayTrack(todayTrackData ?? null)
      setSelectedMood(findMood(todayTrackData?.emotion))
      setMyDailyTracks(myDailyTracksData.slice(0, 6))
    } catch (e) {
      console.error(e)
      setTodayTrack(null)
      setSelectedMood(null)
    }
  }, [])

  const fetchMonthly = useCallback(async () => {
    try {
      const myMonthlyTracksData = await getMonthlyTracks(
        yearMonth.year,
        yearMonth.month
      )
      setMyMonthlyTracks(myMonthlyTracksData)
    } catch (e) {
      console.error(e)
      setMyMonthlyTracks([])
    }
  }, [yearMonth])

  const handleSaveTodayTrack = async (dto: TrackCreateRequestDto) => {
    try {
      const streak = await getCurrentStreak()
      await saveTodayTrack(dto)
      // 오늘 첫 기록이면 저장 전 연속 일수에 하루가 더해진다.
      const nextStreak = streak.currentStreak + 1
      showToast(
        !streak.recordedToday && nextStreak >= 2
          ? `${nextStreak}일 연속 기록했어요.`
          : '오늘의 한 곡으로 남겼어요.'
      )
      searchState.close()
      await fetchTracks()
      await fetchMonthly()
    } catch (err) {
      console.error(err)
      showToast('남기지 못했어요. 잠시 후 다시 시도해주세요.')
    }
  }

  const handlePickEmotion = async (emotionValue: DailyTrackEmotion) => {
    try {
      await saveTodayEmotion(emotionValue)
      setSelectedMood(findMood(emotionValue))
      await fetchMonthly()
      await fetchTracks()
    } catch (e) {
      if (axios.isAxiosError(e) && e.response?.status === 404) {
        showToast('노래를 먼저 추가해주세요.')
        return
      }
      console.error(e)
    }
  }

  useEffect(() => {
    fetchTracks()
  }, [fetchTracks, currentDate])

  useEffect(() => {
    fetchMonthly()
  }, [fetchMonthly])

  useEffect(() => {
    const checkDateChange = () => {
      const nextDate = getTodayDate()
      setCurrentDate((prev) => (prev !== nextDate ? nextDate : prev))
    }

    const handleFocus = () => {
      checkDateChange()
    }

    window.addEventListener('focus', handleFocus)

    const now = new Date()
    const nextMidnight = new Date()
    nextMidnight.setHours(24, 0, 0, 0)

    const timeout = window.setTimeout(() => {
      checkDateChange()

      const interval = window.setInterval(checkDateChange, 60 * 1000)

      ;(
        window as Window & { __dailyTrackDateInterval?: number }
      ).__dailyTrackDateInterval = interval
    }, nextMidnight.getTime() - now.getTime())

    return () => {
      window.removeEventListener('focus', handleFocus)
      window.clearTimeout(timeout)

      const savedInterval = (
        window as Window & { __dailyTrackDateInterval?: number }
      ).__dailyTrackDateInterval

      if (savedInterval) {
        window.clearInterval(savedInterval)
      }
    }
  }, [])

  // 4주짜리 달은 달력이 짧아서 6줄이면 목록이 더 길어진다.
  const weeks = buildCalendarCells(yearMonth.year, yearMonth.month).length / 7
  const recentTracks = myDailyTracks.slice(0, weeks < 5 ? 5 : 6)

  return (
    <div className={ui.page}>
      <div className={styles.layout}>
        <DailyTrackHero
          today={currentDate}
          track={todayTrack}
          mood={selectedMood}
          onPickEmotion={handlePickEmotion}
          onFindTrack={searchState.open}
        />
        {searchState.isOpen && (
          <TrackSearchPanel
            searchState={searchState}
            title="오늘의 한 곡 고르기"
            openLabel="오늘의 한 곡 고르기"
            renderAction={(track) => (
              <button
                type="button"
                className={ui.iconBtn}
                onClick={() => handleSaveTodayTrack(track)}
                aria-label={`${track.name} 오늘의 한 곡으로 남기기`}
              >
                <LuPlus size={20} />
              </button>
            )}
          />
        )}
        <div className={styles.records}>
          <DailyTrackCalendarSection
            monthlyTracks={myMonthlyTracks}
            yearMonth={yearMonth}
            setYearMonth={setYearMonth}
          />
          <RecentTracks tracks={recentTracks} />
        </div>
      </div>
      <Toast message={toastMessage} />
    </div>
  )
}
