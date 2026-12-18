const apiUrl = import.meta.env.VITE_API_BASE_URL;
export const DEFAULT_THUMBNAIL = "/images/default-music-icon.svg";
export const DEFAULT_REQUEST_THUMBNAIL = "/images/default-request-icon.svg";
export const PLUS_THUMBNAIL = "/images/plus-icon.png";

// S3 저장소는 전체 URL 을, 로컬 저장소는 백엔드 기준 경로(/uploads/...)를 내려준다.
export function resolveImageUrl(thumbnailUrl?: string | null) {
  if (!thumbnailUrl) return DEFAULT_THUMBNAIL;
  if (thumbnailUrl.startsWith("http"))
    return thumbnailUrl;
  return `${apiUrl}${thumbnailUrl}`;
}
