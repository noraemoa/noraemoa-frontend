import TrackLikeBtn from "../../../../shared/components/TrackLikeBtn";
import type { Track } from "../../../../types/track";
import {
  getTrackMenuActions,
  type TrackMenuAction,
} from "../../policies/trackMenuActions";
import styles from "../DetailTrackSection/DetailTrackSection.module.css";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

interface PlaylistDetailTrackSectionProps {
  source: string | null;
  isOwner: boolean;
  deleteTrack: (trackId: number) => Promise<void>;
  tracks: Track | null;
  handleSetLocalTracks: (liked: boolean, spotifyId: string) => void;
}
export default function PlaylistDetailTrackSection({
  source,
  isOwner,
  deleteTrack,
  tracks,
  handleSetLocalTracks,
}: PlaylistDetailTrackSectionProps) {
  return (
    <>
      {tracks?.tracks.map((track, idx) => {
        const trackId = track.track.trackId ?? null;
        const trackName = track.track.name ?? "-";
        const durationMs = track.track.durationMs ?? 0;
        const actions: TrackMenuAction[] = getTrackMenuActions({
          source,
          isOwner,
          trackId: trackId ?? null,
          onDeleteTrack: deleteTrack,
        });
        return (
          <div key={trackId} className={styles.trackRow}>
            <div className={styles.colIndex}>{idx + 1}</div>
            <div className={styles.colTitle}>
              <div className={styles.trackName}>{trackName}</div>
            </div>
            <div className={styles.colMeta}>
              {track?.track.artistName ?? "-"}
            </div>
            <div className={styles.colRight}>
              <span className={styles.duration}>
                {Math.floor(durationMs / 60000)}:
                {Math.floor((durationMs % 60000) / 1000)
                  .toString()
                  .padStart(2, "0")}
              </span>
            </div>

            <TrackLikeBtn
              isLike={track.track.liked}
              trackDto={{
                spotifyId: track.track.spotifyId,
                name: track.track.name,
                artist: track.track.artistName,
                album: track.track.album,
                imageUrl: track.track.imageUrl,
                durationMs: track.track.durationMs,
              }}
              handleSetLocalTracks={handleSetLocalTracks}
              className={styles.likeBtn}
            />

            {actions.length > 0 && (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className={styles.moreButton}>•••</button>
                </DropdownMenu.Trigger>

                <DropdownMenu.Content
                  className={styles.dropdownContent}
                  side="bottom"
                  align="end"
                  sideOffset={19}
                  collisionPadding={3}
                  sticky="always"
                >
                  {actions.map((a) => (
                    <DropdownMenu.Item asChild key={a.key}>
                      <button
                        type="button"
                        className={styles.menuItem}
                        onClick={a.onSelect}
                      >
                        {a.label}
                      </button>
                    </DropdownMenu.Item>
                  ))}
                  <DropdownMenu.Separator className={styles.dropdownSeparator} />
                </DropdownMenu.Content>
              </DropdownMenu.Root>
            )}
          </div>
        );
      })}
    </>
  );
}
