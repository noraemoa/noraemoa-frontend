// 백엔드 GlobalExceptionHandler 의 ErrorResponse.
// 인증/인가 필터(401, 403)에서 내려오는 응답은 message 만 있다.
export interface ErrorResponse {
  message: string;
  timestamp?: string;
  status?: number;
  error?: string;
  path?: string;
  fields?: { field: string; message: string }[] | null;
}
