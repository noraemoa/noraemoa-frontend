const apiUrl = import.meta.env.VITE_API_BASE_URL

// S3 저장소는 전체 URL 을, 로컬 저장소는 백엔드 기준 경로(/uploads/...)를 내려준다.
// version 은 같은 주소의 이미지가 바뀌었을 때 브라우저 캐시를 피하려고 붙인다.
export function thumbnailSrc(thumbnailUrl?: string | null, version?: number) {
  if (!thumbnailUrl) return null
  const url = thumbnailUrl.startsWith('http')
    ? thumbnailUrl
    : `${apiUrl}${thumbnailUrl}`
  return version === undefined ? url : `${url}?v=${version}`
}
