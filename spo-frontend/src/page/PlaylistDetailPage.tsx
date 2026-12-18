import { useCallback, useEffect, useRef, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import styles from "../features/detail/components/PlaylistDetail.module.css";
import PlaylistEditModal from "../shared/modals/PlaylistEditModal";
import type { Visibility } from "../types/playlist";
import { useAuthStore } from "../shared/auth/authStore";
import {
  DEFAULT_REQUEST_THUMBNAIL,
  DEFAULT_THUMBNAIL,
  resolveImageUrl,
} from "../utils/image";
import PlaylistMoreBtn from "../features/detail/components/PlaylistMoreBtn/PlaylistMoreBtn";
import DetailHero from "../features/detail/components/DetailHero/DetailHero";
import { useDetailPage } from "../features/detail/hooks/useDetailPage";
import { useTrackSearch } from "../features/search/hooks/useTrackSearch";
import DetailTrackSection from "../features/detail/components/DetailTrackSection/DetailTrackSection";
import DetailSearchPanel from "../features/detail/components/DetailSearchPanel/DetailSearchPanel";
import PageTabs from "../shared/components/PageTabs";

export type Source = "playlist" | "request";
export type Detail = {
  userId: number;
  username: string;
  title: string;
  thumbnailUrl: string | null;
  visibility: Visibility;
  liked?: boolean;
  createdAt?: string;
};
const isSource = (s: string | undefined): s is Source =>
  s === "playlist" || s === "request";

export default function PlaylistDetailPage() {
  const { source, id } = useParams();

  const validSource =
    source === "playlist" || source === "request" ? source : null;
  const parsedId = Number(id);
  const validId = Number.isInteger(parsedId) && parsedId > 0 ? parsedId : null;

  const { refreshPlaylists } = useOutletContext<{
    refreshPlaylists: () => void;
    playlistVersion: number;
  }>();
  const userId = useAuthStore((s) => s.userId);
  const [modalOpen, setModalOpen] = useState(false);

  const [refreshKey, setRefreshKey] = useState(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    searchTracks,
    searchModalOpen,
    search,
    isSubmitted,
    setSearch,
    handleSubmit,
    handleCloseSearch,
    setSearchModalOpen,
  } = useTrackSearch();

  const {
    detail,
    tracks,
    isLoading,
    reload,
    saveThumbnail,
    saveTitle,
    deleteTrack,
    addTrack,
  } = useDetailPage(validSource, validId, refreshPlaylists);

  const isOwner = userId !== null && detail?.userId === userId;

  const thumbnailUrl = detail?.thumbnailUrl;

  const srcThumbnailUrl = thumbnailUrl
    ? `${resolveImageUrl(thumbnailUrl)}?v=${refreshKey}`
    : validSource === "request"
      ? DEFAULT_REQUEST_THUMBNAIL
      : DEFAULT_THUMBNAIL;

  const trackCount =
    (Array.isArray(tracks) ? tracks : tracks?.tracks)?.length ?? 0;

  const openModal = () => {
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  const afterSave = useCallback(async () => {
    refreshPlaylists();
    await reload();
    setRefreshKey((k) => k + 1);
    closeModal();
  }, [refreshPlaylists, reload]);

  useEffect(() => {
    handleCloseSearch();
  }, [validId, validSource]);
  useEffect(() => {
    reload();
  }, [reload]);

  if (isLoading) return <div>Loading</div>;
  if (!detail) return <div>Not found</div>;
  return (
    <div className={styles.page}>
      <div className={styles.tabsWrap}>
        <PageTabs />
      </div>
      <DetailHero
        playlistId={validId}
        srcThumbnailUrl={srcThumbnailUrl}
        onEditClick={!isLoading && isOwner ? openModal : undefined}
        isOwner={isOwner}
        source={validSource}
        detail={detail}
        trackCount={trackCount}
        moreSlot={
          isOwner ? (
            <PlaylistMoreBtn
              isSource={isSource}
              source={validSource}
              numericId={validId}
              refreshPlaylists={refreshPlaylists}
              detail={detail}
              reload={reload}
            />
          ) : null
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
        <DetailSearchPanel
          id={validId}
          searchTracks={searchTracks}
          searchModalOpen={searchModalOpen}
          handleCloseSearch={handleCloseSearch}
          handleSubmit={handleSubmit}
          search={search}
          setSearch={setSearch}
          isSubmitted={isSubmitted}
          setSearchModalOpen={setSearchModalOpen}
          addTrack={addTrack}
        />
      )}
      <PlaylistEditModal
        isOpen={modalOpen}
        onClose={closeModal}
        fileInputRef={fileInputRef}
        uploadThumbnail={saveThumbnail}
        updateTitle={saveTitle}
        preview={srcThumbnailUrl}
        title={detail.title}
        onSave={afterSave}
      />
    </div>
  );
}
