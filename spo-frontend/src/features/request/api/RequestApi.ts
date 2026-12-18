import { api } from "../../../shared/api/client";
import type {
  Request,
  RequestDetail,
  RequestFeedItem,
  RequestTrack,
  RequestTrackRating,
} from "../../../types/request";
import type {
  RecommendedTrackItem,
  TrackCreateRequestDto,
} from "../../../types/track";

//get
export async function getRequestFeed(page = 0, size = 10) {
  const res = await api.get<RequestFeedItem[]>(`/requests/feed`, {
    params: { page, size },
  });
  return res.data;
}

export async function getMyRequests() {
  const res = await api.get<Request[]>(`/requests/me`);
  return res.data;
}

export async function getRequestDetails(requestId: number) {
  const res = await api.get<RequestDetail>(`/requests/${requestId}`);
  return res.data;
}

export async function getRequestTracks(requestId: number) {
  const res = await api.get<RecommendedTrackItem[]>(
    `/requests/${requestId}/tracks`,
  );
  return res.data;
}

//post
export async function addRequest(prompt: string) {
  const res = await api.post<RequestDetail>(`/requests`, { prompt });
  return res.data;
}

export async function uploadRequestThumbnail(requestId: number, file: File) {
  const form = new FormData();
  form.append("file", file);
  const res = await api.post<Request>(`/requests/${requestId}/thumbnail`, form);
  return res.data;
}

export async function addTrackToRequest(
  requestId: number,
  dto: TrackCreateRequestDto,
) {
  const res = await api.post<RequestTrack>(
    `/requests/${requestId}/tracks`,
    dto,
  );
  return res.data;
}

//delete
export async function deleteRequest(requestId: number) {
  await api.delete(`/requests/${requestId}`);
}

export async function deleteTrackByRequest(requestId: number, trackId: number) {
  await api.delete(`/requests/${requestId}/tracks/${trackId}`);
}

//patch
// 백엔드가 생성과 수정에 같은 DTO 를 써서 새 제목을 prompt 필드로 보낸다.
export async function updateRequestTitle(requestId: number, title: string) {
  const res = await api.patch<RequestDetail>(`/requests/${requestId}`, {
    prompt: title,
  });
  return res.data;
}

//put
export async function rateTrackByRequest(
  requestId: number,
  trackId: number,
  rating: number,
) {
  const res = await api.put<RequestTrackRating>(
    `/requests/${requestId}/tracks/${trackId}/rating`,
    { rating },
  );
  return res.data;
}
