import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { addPlaylist } from '../../features/playlists/api/PlaylistApi'
import { addRequest } from '../../features/request/api/RequestApi'
import ActionMenu from '../../shared/components/ActionMenu/ActionMenu'
import PlaylistCreateModal from '../../shared/modals/PlaylistCreateModal'

type Kind = 'playlist' | 'request'

interface CreateMenuProps {
  trigger: ReactNode
  onCreated: (kind: Kind) => void
}

export default function CreateMenu({ trigger, onCreated }: CreateMenuProps) {
  const [kind, setKind] = useState<Kind | null>(null)
  const navigate = useNavigate()

  const handleCreated = (newId: number) => {
    if (!kind) return
    setKind(null)
    onCreated(kind)
    navigate(`/detail/${kind}/${newId}`)
  }

  return (
    <>
      <ActionMenu
        trigger={trigger}
        items={[
          {
            key: 'playlist',
            label: '플레이리스트 만들기',
            onSelect: () => setKind('playlist'),
          },
          {
            key: 'request',
            label: '플리 추천받기',
            onSelect: () => setKind('request'),
          },
        ]}
      />
      <PlaylistCreateModal
        isOpen={kind !== null}
        onClose={() => setKind(null)}
        onCreated={handleCreated}
        addApi={kind === 'request' ? addRequest : addPlaylist}
        title={kind === 'request' ? '플리 추천받기' : '플레이리스트 만들기'}
        placeholder={
          kind === 'request'
            ? '예: 비 오는 날 밤에 듣기 좋은 잔잔한 노래'
            : '플레이리스트 이름'
        }
        submitLabel={kind === 'request' ? '추천받기' : '만들기'}
      />
    </>
  )
}
