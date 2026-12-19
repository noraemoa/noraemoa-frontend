import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useShell } from '../app/useShell'
import styles from '../features/community/components/CommunityHome/CommunityHome.module.css'
import { getRequestFeed } from '../features/request/api/RequestApi'
import RequestPrompt from '../features/request/components/RequestPrompt/RequestPrompt'
import CoverArt from '../shared/components/CoverArt/CoverArt'
import ui from '../shared/styles/ui.module.css'
import type { RequestFeedItem } from '../types/request'
import { thumbnailSrc } from '../utils/image'
import { formatFeedTime } from '../utils/time'

export default function CommunityHome() {
  const { refreshPlaylists, playlistVersion } = useShell()
  const [requests, setRequests] = useState<RequestFeedItem[] | null>(null)

  useEffect(() => {
    getRequestFeed()
      .then(setRequests)
      .catch((error) => {
        console.error(error)
        setRequests([])
      })
  }, [])

  return (
    <div className={ui.page}>
      <header className={ui.pageHeader}>
        <h1 className={ui.pageTitle}>플리 요청</h1>
        <p className={ui.pageDesc}>
          기분이나 상황을 적으면 어울리는 곡을 골라 드려요.
        </p>
      </header>

      <section className={ui.section}>
        <RequestPrompt onCreated={refreshPlaylists} />
      </section>

      <section className={ui.section}>
        <div className={ui.sectionHeader}>
          <div>
            <h2 className={ui.sectionTitle}>최근 요청</h2>
            <p className={ui.sectionDesc}>
              다른 사람들은 이런 노래를 찾고 있어요.
            </p>
          </div>
        </div>

        {requests?.length === 0 && (
          <div className={ui.empty}>
            아직 요청이 없어요. 첫 번째 요청을 남겨보세요.
          </div>
        )}

        <div className={styles.feed}>
          {requests?.map((request) => (
            <Link
              key={request.id}
              to={`/detail/request/${request.id}`}
              className={styles.card}
            >
              <CoverArt
                src={thumbnailSrc(request.thumbnailUrl, playlistVersion)}
                title={request.title}
                small
                className={styles.thumbnail}
              />
              <div className={styles.content}>
                <h3 className={styles.title}>{request.title}</h3>
                <p className={styles.meta}>
                  {request.username} · {request.trackCount}곡 ·{' '}
                  {formatFeedTime(request.createdAt)}
                </p>
                <div className={styles.keywords}>
                  {request.keywords?.slice(0, 3).map((k) => (
                    <span key={k} className={ui.chip}>
                      {k}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
