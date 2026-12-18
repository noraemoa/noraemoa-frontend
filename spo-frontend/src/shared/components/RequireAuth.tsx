import {
  Navigate,
  Outlet,
  useLocation,
  useOutletContext,
} from "react-router-dom";
import { useAuthStore } from "../auth/authStore";

// 백엔드는 GET /public/playlists 와 /auth/** 외에는 모두 로그인이 필요하다.
export default function RequireAuth() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const location = useLocation();
  const context = useOutletContext();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet context={context} />;
}
