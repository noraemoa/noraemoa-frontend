import { useCallback, useEffect, useMemo, useState } from "react";
import type { Detail } from "../../../page/PlaylistDetailPage";
import { createDetailSourceAdapter } from "../services/detailSourceAdapter";
import type {
  RecommendedTrackItem,
  Track,
  TrackSummary,
} from "../../../types/track";

// 요청 썸네일은 생성 후 백그라운드에서 만들어진다(10초 이상). 새로 만든 요청만 잠시 기다린다.
const THUMBNAIL_WAIT_MS = 2 * 60 * 1000;
const THUMBNAIL_POLL_MS = 5 * 1000;

export function useDetailPage(
  source: "playlist" | "request" | null,
  id: number | null,
  onThumbnailReady: () => void,
) {
  const adapter = useMemo(() => {
    if (!source) return null;

    return createDetailSourceAdapter(source);
  }, [source]);
  const [isLoading, setIsLoading] = useState(true);
  const [detail, setDetail] = useState<Detail | null>(null);
  const [tracks, setTracks] = useState<Track | RecommendedTrackItem[] | null>(
    null,
  );

  // 다른 상세로 옮기면 이전 내용을 비운다. 같은 상세의 새로고침 때는 그대로 둔다.
  useEffect(() => {
    setDetail(null);
    setTracks(null);
  }, [adapter, id]);

  const reload = useCallback(async () => {
    if (!adapter || !id) {
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    try {
      const [detailData, trackData] = await Promise.all([
        adapter.getDetail(id),
        adapter.getTracks(id),
      ]);
      setDetail(detailData);
      setTracks(trackData);
    } catch (e) {
      console.error(e);
      // 이전 상세가 남아 있으면 다른 페이지의 내용이 보인다.
      setDetail(null);
      setTracks(null);
    } finally {
      setIsLoading(false);
    }
  }, [adapter, id]);

  const createdAt = detail?.createdAt;
  const waitingThumbnail =
    source === "request" && !!createdAt && !detail?.thumbnailUrl;

  useEffect(() => {
    if (!adapter || !id || !waitingThumbnail || !createdAt) return;
    const deadline = new Date(createdAt).getTime() + THUMBNAIL_WAIT_MS;
    let cancelled = false;
    let timer: number | undefined;

    const schedule = () => {
      if (cancelled || Date.now() >= deadline) return;
      timer = window.setTimeout(async () => {
        try {
          const next = await adapter.getDetail(id);
          if (cancelled) return;
          if (next.thumbnailUrl) {
            setDetail(next);
            onThumbnailReady();
            return;
          }
        } catch (e) {
          console.error(e);
          return;
        }
        schedule();
      }, THUMBNAIL_POLL_MS);
    };
    schedule();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [adapter, id, waitingThumbnail, createdAt, onThumbnailReady]);

  // 저장 후 새로고침은 수정 모달의 onSave 에서 한 번만 한다.
  const saveThumbnail = useCallback(
    async (file: File) => {
      if (!adapter || !id) return;
      await adapter.uploadThumbnail(id, file);
    },
    [adapter, id],
  );

  const saveTitle = useCallback(
    async (title: string) => {
      if (!adapter || !id) return;
      await adapter.updateTitle(id, title);
    },
    [adapter, id],
  );

  const deleteTrack = useCallback(
    async (trackId: number) => {
      if (!adapter || !id) return;
      await adapter.deleteTrack(id, trackId);
      await reload();
    },
    [adapter, id, reload],
  );

  const addTrack = useCallback(
    async (track: TrackSummary) => {
      if (!adapter || !id) return;
      await adapter.addTrack(id, track);
      await reload();
    },
    [adapter, id, reload],
  );

  return {
    detail,
    tracks,
    isLoading,
    reload,
    saveThumbnail,
    saveTitle,
    deleteTrack,
    addTrack,
  };
}
