// iTunes Search API. 키가 필요 없고 브라우저에서 바로 부를 수 있다.
// 분당 약 20회 제한이 있으므로 목록에서 한꺼번에 부르지 말고 곡 정보를 열 때만 부른다.
import type { TrackSummary } from '../../types/track'

interface ItunesSong {
  trackName: string
  artistName: string
  collectionName?: string
  artworkUrl100?: string
  primaryGenreName?: string
  releaseDate?: string
  trackTimeMillis?: number
  trackViewUrl?: string
  artistViewUrl?: string
}

export interface TrackMetadata {
  album?: string
  artworkUrl?: string
  genre?: string
  releaseDate?: string
  durationMs?: number
  trackUrl?: string
  artistUrl?: string
}

// 한국 스토어 검색은 결과가 거의 없어서 미국, 일본 순으로 찾는다.
const STORES = ['us', 'jp']
const DURATION_TOLERANCE_MS = 4000
const OTHER_VERSION =
  /instrumental|karaoke|remix|live|acoustic|cover|sped up|slowed|inst\./i

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}]/gu, '')

// "Title (feat. X)", "Title - Remastered" 의 덧붙은 부분을 뗀다.
const baseTitle = (title: string) =>
  normalize(title.replace(/\(.*?\)|\[.*?\]/g, '').replace(/\s-\s.*$/, '')) ||
  normalize(title)

function isSameSong(track: TrackSummary, song: ItunesSong) {
  if (OTHER_VERSION.test(song.trackName) !== OTHER_VERSION.test(track.name))
    return false
  if (baseTitle(song.trackName) !== baseTitle(track.name)) return false

  const artist = normalize(track.artist ?? '')
  const songArtist = normalize(song.artistName)
  const artistMatches =
    !!artist && (songArtist.includes(artist) || artist.includes(songArtist))
  if (!artistMatches) return false

  if (!track.durationMs || !song.trackTimeMillis) return true
  return (
    Math.abs(track.durationMs - song.trackTimeMillis) <= DURATION_TOLERANCE_MS
  )
}

const cache = new Map<string, TrackMetadata | null>()

export async function findTrackMetadata(
  track: TrackSummary,
  signal?: AbortSignal
): Promise<TrackMetadata | null> {
  const key = track.spotifyId
  const cached = cache.get(key)
  if (cached !== undefined) return cached

  for (const country of STORES) {
    const params = new URLSearchParams({
      term: `${track.name} ${track.artist ?? ''}`.trim(),
      entity: 'song',
      limit: '10',
      country,
    })
    const res = await fetch(`https://itunes.apple.com/search?${params}`, {
      signal,
    })
    if (!res.ok) throw new Error(`iTunes ${res.status}`)
    const { results } = (await res.json()) as { results: ItunesSong[] }
    const song = results.find((r) => isSameSong(track, r))
    if (!song) continue

    const metadata: TrackMetadata = {
      album: song.collectionName,
      artworkUrl: song.artworkUrl100?.replace('100x100bb', '600x600bb'),
      genre: song.primaryGenreName,
      releaseDate: song.releaseDate,
      durationMs: song.trackTimeMillis,
      trackUrl: song.trackViewUrl,
      artistUrl: song.artistViewUrl,
    }
    cache.set(key, metadata)
    return metadata
  }
  cache.set(key, null)
  return null
}
