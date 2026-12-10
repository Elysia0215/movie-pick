import react from "@vitejs/plugin-react";
// Tailwind CSS 플러그인
import tailwindcss from "@tailwindcss/vite";

import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // /api 로 시작하는 요청은 파이썬 서버(8000)로 넘김 → CORS 오류 피하기
      "/api": "http://127.0.0.1:8000",
    },
  },
});
