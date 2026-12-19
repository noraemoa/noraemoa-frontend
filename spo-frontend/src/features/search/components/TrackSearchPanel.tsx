import type { ReactNode } from 'react'
import { LuSearch, LuX } from 'react-icons/lu'
import TrackRow from '../../../shared/components/TrackRow/TrackRow'
import rowStyles from '../../../shared/components/TrackRow/TrackRow.module.css'
import ui from '../../../shared/styles/ui.module.css'
import { toTrackSummary, type TrackSummary } from '../../../types/track'
import type { useTrackSearch } from '../hooks/useTrackSearch'
import styles from './TrackSearchPanel.module.css'

interface TrackSearchPanelProps {
  searchState: ReturnType<typeof useTrackSearch>
  title: string
  openLabel: string
  renderAction: (track: TrackSummary) => ReactNode
}

export default function TrackSearchPanel({
  searchState,
  title,
  openLabel,
  renderAction,
}: TrackSearchPanelProps) {
  const {
    results,
    isOpen,
    search,
    isSearching,
    error,
    setSearch,
    handleSubmit,
    open,
    close,
  } = searchState

  if (!isOpen) {
    return (
      <button type="button" className={ui.btnPrimary} onClick={open}>
        <LuSearch size={18} aria-hidden="true" />
        {openLabel}
      </button>
    )
  }

  return (
    <section className={styles.panel}>
      <div className={styles.header}>
        <h2 className={ui.sectionTitle}>{title}</h2>
        <button
          type="button"
          className={ui.iconBtn}
          onClick={close}
          aria-label="검색 닫기"
        >
          <LuX size={20} />
        </button>
      </div>

      <form className={styles.form} role="search" onSubmit={handleSubmit}>
        <input
          className={ui.input}
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="곡, 아티스트, 앨범 검색"
          aria-label={title}
          autoFocus
        />
        <button
          type="submit"
          className={ui.btnPrimary}
          disabled={isSearching || !search.trim()}
        >
          {isSearching ? '찾는 중' : '검색'}
        </button>
      </form>

      {error && <p className={ui.errorText}>{error}</p>}
      {results?.length === 0 && (
        <p className={styles.noResult}>
          찾는 곡이 없어요. 영문 제목이나 아티스트 이름으로도 찾아보세요.
        </p>
      )}
      {results && results.length > 0 && (
        <ul className={`${rowStyles.list} ${styles.results}`}>
          {results.map(({ track }) => {
            const summary = toTrackSummary(track)
            return (
              <TrackRow
                key={track.spotifyId}
                track={summary}
                action={renderAction(summary)}
              />
            )
          })}
        </ul>
      )}
    </section>
  )
}
