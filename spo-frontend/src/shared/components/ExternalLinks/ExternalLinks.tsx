import { SiApplemusic, SiYoutube, SiYoutubemusic } from 'react-icons/si'
import ui from '../../styles/ui.module.css'
import styles from './ExternalLinks.module.css'
import {
  appleMusicSearchUrl,
  youtubeMusicSearchUrl,
  youtubeSearchUrl,
} from '../../../utils/externalLinks'

interface ExternalLinksProps {
  name: string
  artist?: string
  // 정확한 곡 주소를 알면 검색 대신 그 주소로 보낸다.
  appleUrl?: string
  variant?: 'icon' | 'button'
}

export default function ExternalLinks({
  name,
  artist,
  appleUrl,
  variant = 'icon',
}: ExternalLinksProps) {
  const links = [
    {
      label: 'Apple Music',
      href: appleUrl ?? appleMusicSearchUrl(name, artist),
      icon: <SiApplemusic className={styles.apple} />,
    },
    {
      label: 'YouTube',
      href: youtubeSearchUrl(name, artist),
      icon: <SiYoutube className={styles.youtube} />,
    },
    {
      label: 'YouTube Music',
      href: youtubeMusicSearchUrl(name, artist),
      icon: <SiYoutubemusic className={styles.youtube} />,
    },
  ]

  if (variant === 'button') {
    return (
      <div className={styles.buttons}>
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className={`${ui.btnGhost} ${styles.button}`}
          >
            {link.icon}
            {link.label}
          </a>
        ))}
      </div>
    )
  }

  return (
    <>
      {links.slice(0, 2).map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={`${ui.iconBtn} ${styles.icon}`}
          aria-label={`${name} ${link.label}에서 듣기`}
          title={`${link.label}에서 듣기`}
        >
          {link.icon}
        </a>
      ))}
    </>
  )
}
