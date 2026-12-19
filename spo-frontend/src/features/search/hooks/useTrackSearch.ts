import { useCallback, useState } from 'react'
import { searchTrack } from '../../track/api/TrackApi'
import type { TrackDetails } from '../../../types/track'

export function useTrackSearch() {
  const [results, setResults] = useState<TrackDetails[] | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const keyword = search.trim()
    if (isSearching || !keyword) return

    try {
      setIsSearching(true)
      setError('')
      setResults((await searchTrack(keyword)).tracks)
    } catch (err) {
      console.error(err)
      setResults(null)
      setError('검색하지 못했어요. 잠시 후 다시 시도해주세요.')
    } finally {
      setIsSearching(false)
    }
  }

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => {
    setIsOpen(false)
    setResults(null)
    setSearch('')
    setError('')
  }, [])

  return {
    results,
    isOpen,
    search,
    isSearching,
    error,
    setSearch,
    handleSubmit,
    open,
    close,
  }
}
