import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { LuPlus } from 'react-icons/lu'
import { useShell } from '../app/useShell'
import {
  addTrackToPlaylist,
  getMyPlaylists,
} from '../features/playlists/api/PlaylistApi'
import { searchTrack } from '../features/track/api/TrackApi'
import { getErrorMessage } from '../shared/api/errorMessage'
import ActionMenu from '../shared/components/ActionMenu/ActionMenu'
import ExternalLinks from '../shared/components/ExternalLinks/ExternalLinks'
import Toast from '../shared/components/Toast/Toast'
import { useToast } from '../shared/components/Toast/useToast'
import TrackRow from '../shared/components/TrackRow/TrackRow'
import rowStyles from '../shared/components/TrackRow/TrackRow.module.css'
import ui from '../shared/styles/ui.module.css'
import type { Playlist } from '../types/playlist'
import {
  toTrackSummary,
  type TrackDetails,
  type TrackSummary,
} from '../types/track'

// 백엔드가 한 번에 내려주는 최대 곡 수
const MAX_RESULTS = 30

export default function SearchPage() {
  const keyword = useParams().id ?? ''
  const { playlistVersion } = useShell()
  const [tracks, setTracks] = useState<TrackDetails[]>([])
  const [status, setStatus] = useState<'loading' | 'done' | 'error'>('loading')
  const [playlists, setPlaylists] = useState<Playlist[]>([])
  const { toastMessage, showToast } = useToast()

  useEffect(() => {
    let cancelled = false
    const fetchTracks = async () => {
      setStatus('loading')
      try {
        const res = await searchTrack(keyword)
        if (cancelled) return
        setTracks(res.tracks)
        setStatus('done')
      } catch (e) {
        console.error(e)
        if (cancelled) return
        setTracks([])
        setStatus('error')
      }
    }
    fetchTracks()
    return () => {
      cancelled = true
    }
  }, [keyword])

  useEffect(() => {
    getMyPlaylists().then(setPlaylists).catch(console.error)
  }, [playlistVersion])

  const handleLikeChange = (liked: boolean, spotifyId: string) =>
    setTracks((prev) =>
      prev.map((item) =>
        item.track.spotifyId === spotifyId
          ? { ...item, track: { ...item.track, liked: !liked } }
          : item
      )
    )

  const handleAddTrack = async (playlist: Playlist, track: TrackSummary) => {
    try {
      await addTrackToPlaylist(playlist.id, track)
      showToast(`‘${playlist.title}’에 추가했어요.`)
    } catch (e) {
      console.error(e)
      showToast(getErrorMessage(e, '추가하지 못했어요.'))
    }
  }

  return (
    <div className={ui.page}>
      <header className={ui.pageHeader}>
        <h1 className={ui.pageTitle}>‘{keyword}’ 검색 결과</h1>
        {status === 'done' && tracks.length > 0 && (
          <p className={ui.pageDesc}>
            {tracks.length >= MAX_RESULTS
              ? `가장 가까운 ${MAX_RESULTS}곡을 찾았어요.`
              : `${tracks.length}곡을 찾았어요.`}
          </p>
        )}
      </header>

      {status === 'error' && (
        <div className={ui.empty}>
          검색하지 못했어요. 잠시 후 다시 시도해주세요.
        </div>
      )}

      {status === 'done' && tracks.length === 0 && (
        <div className={ui.empty}>
          <p className={ui.emptyTitle}>노래모아에 아직 없는 곡이에요</p>
          <p className={ui.pageDesc}>
            영문 제목이나 아티스트 이름으로 다시 찾거나, 바로 들으러 가보세요.
          </p>
          <br />
          <ExternalLinks name={keyword} />
        </div>
      )}

      {tracks.length > 0 && (
        <ul className={rowStyles.list}>
          {tracks.map(({ track }) => {
            const summary = toTrackSummary(track)
            return (
              <TrackRow
                key={track.spotifyId}
                track={summary}
                liked={track.liked}
                onLikeChange={handleLikeChange}
                action={
                  <ActionMenu
                    title="플레이리스트에 추가"
                    emptyText="아직 만든 플레이리스트가 없어요."
                    trigger={
                      <button
                        type="button"
                        className={ui.iconBtn}
                        aria-label={`${track.name} 플레이리스트에 추가`}
                      >
                        <LuPlus size={20} />
                      </button>
                    }
                    items={playlists.map((p) => ({
                      key: p.id,
                      label: p.title,
                      onSelect: () => handleAddTrack(p, summary),
                    }))}
                  />
                }
              />
            )
          })}
        </ul>
      )}

      <Toast message={toastMessage} />
    </div>
  )
}
