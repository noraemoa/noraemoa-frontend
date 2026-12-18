import TrackLikeBtn from "../../../../shared/components/TrackLikeBtn";
import TrackRatingBtn from "../../../../shared/components/TrackRatingBtn/TrackRatingBtn";
import type { RecommendedTrackItem } from "../../../../types/track";
import {
  getTrackMenuActions,
  type TrackMenuAction,
} from "../../policies/trackMenuActions";
import styles from "../DetailTrackSection/DetailTrackSection.module.css";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

interface RequestDetailTrackSectionProps {
  source: string | null;
  isOwner: boolean;
  deleteTrack: (trackId: number) => Promise<void>;
  tracks: RecommendedTrackItem[] | null;
  handleRateTrack: (trackId: number, value: number) => Promise<void>;
  handleSetLocalTracks: (liked: boolean, spotifyId: string) => void;
}
export default function RequestDetailTrackSection({
  source,
  isOwner,
  deleteTrack,
  tracks,
  handleRateTrack,
  handleSetLocalTracks,
}: RequestDetailTrackSectionProps) {
  return (
    <>
      {tracks?.map((track, idx) => {
        const trackId = track.trackId ?? null;
        const trackName = track.trackName ?? "-";
        const durationMs = track.durationMs ?? 0;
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
            <div className={styles.colMeta}>{track?.artistName ?? "-"}</div>
            <div className={styles.colRight}>
              <span className={styles.duration}>
                {Math.floor(durationMs / 60000)}:
                {Math.floor((durationMs % 60000) / 1000)
                  .toString()
                  .padStart(2, "0")}
              </span>
            </div>

            <div>
              <TrackRatingBtn
                rating={track.rating ?? 0}
                onRate={(value) => {
                  handleRateTrack(track.trackId, value);
                }}
                className={styles.ratingBtn}
              />
            </div>

            <TrackLikeBtn
              isLike={track.liked}
              trackDto={{
                spotifyId: track.spotifyId,
                name: track.trackName,
                artist: track.artistName,
                album: track.albumName,
                imageUrl: track.imageUrl,
                durationMs: track.durationMs,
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
