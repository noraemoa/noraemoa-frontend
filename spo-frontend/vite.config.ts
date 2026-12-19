import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],
    server: {
      port: 3000,
      // 문서를 저장하는 동안 파일이 잠기면 감시 오류로 서버가 꺼진다.
      watch: { ignored: ["**/docs/**"] },

      proxy: {
        // 백엔드 경로에는 /api 가 없어서 떼고 전달한다. (/api/playlists -> /playlists)
        "/api": {
          target: env.DEV_API_PROXY_TARGET || "http://localhost:8080",
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ""),
        },
      },
    },
  };
});
