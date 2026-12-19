import { useCallback, useEffect, useState } from 'react'
import {
  type DailyTrackEmotionOption,
  type DailyTrack,
  type DailyTrackEmotion,
} from '../types/dailyTrack'
import {
  getCurrentStreak,
  getMonthlyTracks,
  getMyDailyTracks,
  getTodayTrack,
  saveTodayEmotion,
  saveTodayTrack,
} from '../features/dailyTrack/api/DailyTrackApi'
import type { TrackCreateRequestDto } from '../types/track'
import { getTodayDate, getYearMonth } from '../utils/date'
import DailyTrackHero from '../features/dailyTrack/components/DailyTrackHero/DailyTrackHero'
import DailyTrackHistorySection from '../features/dailyTrack/components/DailyTrackHistorySection/DailyTrackHistorySection'
import { findEmotion } from '../features/dailyTrack/constants/dailyTrackEmotion'
import DailyTrackCalendarSection from '../features/dailyTrack/components/DailyTrackCalendarSection/DailyTrackCalendarSection'
import axios from 'axios'
import { LuPlus } from 'react-icons/lu'
import TrackSearchPanel from '../features/search/components/TrackSearchPanel'
import { useTrackSearch } from '../features/search/hooks/useTrackSearch'
import Toast from '../shared/components/Toast/Toast'
import { useToast } from '../shared/components/Toast/useToast'
import ui from '../shared/styles/ui.module.css'

export default function DailyTrackPage() {
  const [currentDate, setCurrentDate] = useState(getTodayDate())
  const [todayTrack, setTodayTrack] = useState<DailyTrack | null>(null)
  const [myDailyTracks, setMyDailyTracks] = useState<DailyTrack[]>([])
  const [selectedEmotion, setSelectedEmotion] =
    useState<DailyTrackEmotionOption | null>(null)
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
      setSelectedEmotion(findEmotion(todayTrackData?.emotion))
      setMyDailyTracks(myDailyTracksData.slice(0, 7))
    } catch (e) {
      console.error(e)
      setTodayTrack(null)
      setSelectedEmotion(null)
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
      setSelectedEmotion(findEmotion(emotionValue))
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

  return (
    <div className={ui.page}>
      <DailyTrackHero
        today={currentDate}
        track={todayTrack}
        emotion={selectedEmotion}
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
      <DailyTrackCalendarSection
        monthlyTracks={myMonthlyTracks}
        yearMonth={yearMonth}
        setYearMonth={setYearMonth}
      />
      <DailyTrackHistorySection tracks={myDailyTracks} />
      <Toast message={toastMessage} />
    </div>
  )
}
