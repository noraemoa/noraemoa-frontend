import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LuEllipsis } from 'react-icons/lu'
import type { Detail, Source } from '../../../../page/PlaylistDetailPage'
import ActionMenu, {
  type ActionMenuItem,
} from '../../../../shared/components/ActionMenu/ActionMenu'
import ui from '../../../../shared/styles/ui.module.css'
import {
  deletePlaylist,
  updatePlaylistVisibility,
} from '../../../playlists/api/PlaylistApi'
import { deleteRequest } from '../../../request/api/RequestApi'

interface PlaylistMoreBtnProps {
  source: Source
  id: number
  detail: Detail
  refreshPlaylists: () => void
  reload: () => Promise<void>
  onEditClick: () => void
}

export default function PlaylistMoreBtn({
  source,
  id,
  detail,
  refreshPlaylists,
  reload,
  onEditClick,
}: PlaylistMoreBtnProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const navigate = useNavigate()
  const isPrivate = detail.visibility === 'PRIVATE'

  const handleDelete = async () => {
    if (isDeleting) return
    if (!window.confirm('이 플레이리스트를 삭제할까요?')) return

    setIsDeleting(true)
    try {
      if (source === 'playlist') {
        await deletePlaylist(id)
        navigate('/')
      } else {
        await deleteRequest(id)
        navigate('/community')
      }
      refreshPlaylists()
    } catch (e) {
      console.error(e)
    } finally {
      setIsDeleting(false)
    }
  }

  const handleVisibility = async () => {
    try {
      await updatePlaylistVisibility(id, isPrivate ? 'PUBLIC' : 'PRIVATE')
      await reload()
    } catch (e) {
      console.error(e)
    }
  }

  const items: ActionMenuItem[] = [
    { key: 'edit', label: '표지와 제목 수정', onSelect: onEditClick },
  ]
  if (source === 'playlist') {
    items.push({
      key: 'visibility',
      label: isPrivate ? '공개로 바꾸기' : '비공개로 바꾸기',
      onSelect: handleVisibility,
    })
  }
  items.push({
    key: 'delete',
    label: '삭제',
    onSelect: handleDelete,
    disabled: isDeleting,
    danger: true,
  })

  return (
    <ActionMenu
      trigger={
        <button type="button" className={ui.iconBtn} aria-label="더보기">
          <LuEllipsis size={22} />
        </button>
      }
      items={items}
    />
  )
}
