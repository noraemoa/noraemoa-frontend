import axios from "axios";
import type { ErrorResponse } from "../../types/error";

// 백엔드가 내려준 오류 메시지를 꺼낸다. 없으면 fallback 을 쓴다.
export function getErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError<ErrorResponse | string>(error)) return fallback;

  const status = error.response?.status;
  const data = error.response?.data;
  // 500 의 "서버 오류"나 프록시의 오류 본문은 사용자에게 도움이 되지 않는다.
  if (!status || !data || (status >= 500 && status !== 503)) return fallback;

  // 업로드 용량 초과는 JSON 이 아니라 문자열로 내려온다.
  if (typeof data === "string") return status === 400 ? data : fallback;

  return data.fields?.[0]?.message || data.message || fallback;
}
