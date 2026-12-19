// GET /requests/me, POST /requests/{id}/thumbnail
export interface Request {
  id: number;
  userId: number;
  title: string;
  thumbnailUrl: string | null;
}

// POST /requests, GET /requests/{id}, PATCH /requests/{id}
export interface RequestDetail {
  id: number;
  userId: number;
  username: string;
  originalPrompt: string;
  title: string;
  // 썸네일은 요청 생성 후 비동기로 만들어져서 처음에는 null 이다.
  thumbnailUrl: string | null;
  keywords: string[];
  createdAt: string;
}

// GET /requests/feed
export interface RequestFeedItem {
  id: number;
  username: string;
  // 백엔드 DTO 에 필드는 있지만 아직 값을 채우지 않아 항상 null 이다.
  originalPrompt: string | null;
  title: string;
  thumbnailUrl: string | null;
  keywords: string[];
  trackCount: number;
  createdAt: string;
}

export interface RequestTrack {
  id: number;
  requestId: number;
  trackId: number;
}

export interface RequestTrackRating {
  requestId: number;
  userId: number;
  trackId: number;
  rating: number;
}
