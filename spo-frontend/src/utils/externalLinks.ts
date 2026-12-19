// 앱 안에서 재생하지 않고 음악 서비스의 검색 결과로 보낸다.
const query = (...words: (string | undefined)[]) =>
  encodeURIComponent(words.filter(Boolean).join(' '))

export const appleMusicSearchUrl = (name: string, artist?: string) =>
  `https://music.apple.com/kr/search?term=${query(name, artist)}`

export const youtubeSearchUrl = (name: string, artist?: string) =>
  `https://www.youtube.com/results?search_query=${query(name, artist)}`

export const youtubeMusicSearchUrl = (name: string, artist?: string) =>
  `https://music.youtube.com/search?q=${query(name, artist)}`
