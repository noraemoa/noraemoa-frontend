import { IoHeart, IoHeartOutline } from 'react-icons/io5'
import type { TrackCreateRequestDto } from '../../types/track'
import {
  addTrackLike,
  deleteTrackLike,
} from '../../features/track/api/TrackApi'
import styles from './LikeBtn.module.css'
import ui from '../styles/ui.module.css'

interface LikeBtnProps {
  isLike: boolean
  trackDto: TrackCreateRequestDto
  // 바뀌기 전의 좋아요 상태를 넘긴다.
  handleSetLocalTracks: (liked: boolean, spotifyId: string) => void
}

export default function TrackLikeBtn({
  isLike,
  trackDto,
  handleSetLocalTracks,
}: LikeBtnProps) {
  const toggleLike = async () => {
    try {
      if (isLike) {
        await deleteTrackLike(trackDto.spotifyId)
      } else {
        await addTrackLike(trackDto)
      }
      handleSetLocalTracks(isLike, trackDto.spotifyId)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <button
      type="button"
      className={`${ui.iconBtn} ${isLike ? styles.liked : ''}`}
      onClick={toggleLike}
      aria-pressed={isLike}
      aria-label={`${trackDto.name} 좋아요`}
    >
      {isLike ? <IoHeart size={20} /> : <IoHeartOutline size={20} />}
    </button>
  )
}
