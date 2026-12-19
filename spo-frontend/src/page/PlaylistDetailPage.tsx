import { useCallback, useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { LuPlus } from 'react-icons/lu'
import { useShell } from '../app/useShell'
import DetailHero from '../features/detail/components/DetailHero/DetailHero'
import DetailTrackSection from '../features/detail/components/DetailTrackSection/DetailTrackSection'
import PlaylistMoreBtn from '../features/detail/components/PlaylistMoreBtn/PlaylistMoreBtn'
import { useDetailPage } from '../features/detail/hooks/useDetailPage'
import TrackSearchPanel from '../features/search/components/TrackSearchPanel'
import { useTrackSearch } from '../features/search/hooks/useTrackSearch'
import { getErrorMessage } from '../shared/api/errorMessage'
import { useAuthStore } from '../shared/auth/authStore'
import Toast from '../shared/components/Toast/Toast'
import { useToast } from '../shared/components/Toast/useToast'
import PlaylistEditModal from '../shared/modals/PlaylistEditModal'
import ui from '../shared/styles/ui.module.css'
import type { Visibility } from '../types/playlist'
import type { TrackSummary } from '../types/track'
import { thumbnailSrc } from '../utils/image'

export type Source = 'playlist' | 'request'
export type Detail = {
  userId: number
  username: string
  title: string
  thumbnailUrl: string | null
  visibility: Visibility
  liked?: boolean
  createdAt?: string
}

export default function PlaylistDetailPage() {
  const { source, id } = useParams()
  const validSource: Source | null =
    source === 'playlist' || source === 'request' ? source : null
  const parsedId = Number(id)
  const validId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null

  const { refreshPlaylists } = useShell()
  const userId = useAuthStore((s) => s.userId)
  const [modalOpen, setModalOpen] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { toastMessage, showToast } = useToast()

  const searchState = useTrackSearch()
  const closeSearch = searchState.close

  const {
    detail,
    tracks,
    isLoading,
    reload,
    saveThumbnail,
    saveTitle,
    deleteTrack,
    addTrack,
  } = useDetailPage(validSource, validId, refreshPlaylists)

  const isOwner = userId !== null && detail?.userId === userId
  const imageUrl = thumbnailSrc(detail?.thumbnailUrl, refreshKey)
  const trackCount =
    (Array.isArray(tracks) ? tracks : tracks?.tracks)?.length ?? 0

  const afterSave = useCallback(async () => {
    refreshPlaylists()
    await reload()
    setRefreshKey((k) => k + 1)
    setModalOpen(false)
  }, [refreshPlaylists, reload])

  const handleAddTrack = async (track: TrackSummary) => {
    try {
      await addTrack(track)
      showToast('곡을 추가했어요.')
    } catch (e) {
      console.error(e)
      showToast(getErrorMessage(e, '추가하지 못했어요.'))
    }
  }

  useEffect(() => {
    closeSearch()
  }, [validId, validSource, closeSearch])

  useEffect(() => {
    reload()
  }, [reload])

  if (!detail || !validSource || !validId) {
    return (
      <div className={ui.page}>
        {!isLoading && (
          <div className={ui.empty}>
            찾을 수 없거나 비공개인 플레이리스트예요.
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={ui.page}>
      <DetailHero
        key={`${validSource}-${validId}`}
        playlistId={validId}
        imageUrl={imageUrl}
        onEditClick={isOwner ? () => setModalOpen(true) : undefined}
        source={validSource}
        detail={detail}
        trackCount={trackCount}
        moreSlot={
          isOwner && (
            <PlaylistMoreBtn
              source={validSource}
              id={validId}
              detail={detail}
              refreshPlaylists={refreshPlaylists}
              reload={reload}
              onEditClick={() => setModalOpen(true)}
            />
          )
        }
      />

      <DetailTrackSection
        source={validSource}
        validId={validId}
        isOwner={isOwner}
        tracks={tracks}
        deleteTrack={deleteTrack}
      />

      {/* 곡 추가는 소유자만 가능하다. 남의 것이면 백엔드가 404 를 준다. */}
      {isOwner && (
        <TrackSearchPanel
          searchState={searchState}
          title="곡 추가"
          openLabel="곡 추가하기"
          renderAction={(track) => (
            <button
              type="button"
              className={ui.iconBtn}
              onClick={() => handleAddTrack(track)}
              aria-label={`${track.name} 추가`}
            >
              <LuPlus size={20} />
            </button>
          )}
        />
      )}

      <PlaylistEditModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        fileInputRef={fileInputRef}
        uploadThumbnail={saveThumbnail}
        updateTitle={saveTitle}
        preview={imageUrl}
        title={detail.title}
        onSave={afterSave}
      />
      <Toast message={toastMessage} />
    </div>
  )
}
