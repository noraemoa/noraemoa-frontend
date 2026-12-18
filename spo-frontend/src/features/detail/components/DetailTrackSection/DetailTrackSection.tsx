import styles from "./DetailTrackSection.module.css";
import type { RecommendedTrackItem, Track } from "../../../../types/track";
import { useEffect, useState } from "react";
import { rateTrackByRequest } from "../../../request/api/RequestApi";
import RequestDetailTrackSection from "../RequestDetailTrackSection/RequestDetailTrackSection";
import PlaylistDetailTrackSection from "../PlaylistDetailTrackSection/PlaylistDetailTrackSection";

interface DetailTrackSectionProps {
  source: string | null;
  validId: number | null;
  isOwner: boolean;
  // 요청이면 배열, 플레이리스트면 Track
  tracks: Track | RecommendedTrackItem[] | null;
  deleteTrack: (trackId: number) => Promise<void>;
}

export default function DetailTrackSection({
  source,
  isOwner,
  tracks,
  deleteTrack,
  validId,
}: DetailTrackSectionProps) {
  const [localTracks, setLocalTracks] = useState(tracks);

  useEffect(() => {
    setLocalTracks(tracks);
  }, [tracks]);

  const handleSetLocalTracks = (liked: boolean, spotifyId: string) => {
    setLocalTracks((prev) => {
      if (!prev) return prev;

      if (Array.isArray(prev)) {
        return prev.map((item) =>
          item.spotifyId === spotifyId ? { ...item, liked: !liked } : item,
        );
      }

      return {
        ...prev,
        tracks: prev.tracks.map((item) =>
          item.track.spotifyId === spotifyId
            ? { ...item, track: { ...item.track, liked: !liked } }
            : item,
        ),
      };
    });
  };

  const handleRateTrack = async (trackId: number, value: number) => {
    if (!validId) return;
    try {
      const { rating } = await rateTrackByRequest(validId, trackId, value);
      setLocalTracks((prev) =>
        Array.isArray(prev)
          ? prev.map((item) =>
              item.trackId === trackId ? { ...item, rating } : item,
            )
          : prev,
      );
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className={styles.body}>
      <div className={styles.trackHeader}>
        <div className={styles.colIndex}>#</div>
        <div className={styles.colTitle}>제목</div>
        <div className={styles.colMeta}>아티스트</div>
        <div className={styles.colRight}>길이</div>
        <div className={styles.colRating}></div>
        <div className={styles.colLike}></div>
        <div className={styles.colMore}></div>
      </div>

      <div className={styles.trackList}>
        {Array.isArray(localTracks) ? (
          <RequestDetailTrackSection
            source={source}
            isOwner={isOwner}
            deleteTrack={deleteTrack}
            tracks={localTracks}
            handleRateTrack={handleRateTrack}
            handleSetLocalTracks={handleSetLocalTracks}
          />
        ) : (
          <PlaylistDetailTrackSection
            source={source}
            isOwner={isOwner}
            deleteTrack={deleteTrack}
            tracks={localTracks}
            handleSetLocalTracks={handleSetLocalTracks}
          />
        )}
      </div>
    </div>
  );
}
