import { IoHeart, IoHeartOutline } from 'react-icons/io5'
import {
  addPlaylistLike,
  deletePlaylistLike,
} from '../../../features/playlists/api/PlaylistApi'
import likeStyles from '../LikeBtn.module.css'
import ui from '../../styles/ui.module.css'

interface PlaylistLikeBtnProps {
  isLike: boolean
  playlistId: number
  setLiked: React.Dispatch<React.SetStateAction<boolean>>
}

export default function PlaylistLikeBtn({
  isLike,
  playlistId,
  setLiked,
}: PlaylistLikeBtnProps) {
  const toggleLike = async () => {
    try {
      if (isLike) {
        await deletePlaylistLike(playlistId)
      } else {
        await addPlaylistLike(playlistId)
      }
      setLiked(!isLike)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <button
      type="button"
      className={ui.btnGhost}
      onClick={toggleLike}
      aria-pressed={isLike}
    >
      {isLike ? (
        <IoHeart size={18} className={likeStyles.liked} />
      ) : (
        <IoHeartOutline size={18} />
      )}
      좋아요
    </button>
  )
}
