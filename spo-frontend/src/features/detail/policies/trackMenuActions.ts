export type TrackMenuAction = {
  key: string;
  label: string;
  onSelect: () => void;
};

type TrackMenuContext = {
  source: string | null;
  isOwner: boolean;
  trackId: number | null;
  onDeleteTrack: (trackId: number) => Promise<void>;
};
export function getTrackMenuActions({
  source,
  isOwner,
  trackId,
  onDeleteTrack,
}: TrackMenuContext): TrackMenuAction[] {
  if (!trackId) return [];
  if (source === "playlist") {
    return isOwner
      ? [
          {
            key: "remove",
            label: "플레이리스트에서 제거",
            onSelect: () => onDeleteTrack(trackId),
          },
        ]
      : [];
  }
  if (source === "request") {
    return isOwner
      ? [
          {
            key: "remove",
            label: "요청에서 제거",
            onSelect: () => onDeleteTrack(trackId),
          },
        ]
      : [];
  }
  return [];
}
