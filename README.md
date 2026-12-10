# 🎬 MOVIE PICK

CH2 미니 프로젝트 · React + TypeScript + Tailwind CSS 영화 소개 앱

- 1차: 정적 영화 소개 페이지
- 2차: Python 서버 JSON에서 영화 불러오기 · 검색 · 장르 필터 · 찜(localStorage) · 리뷰 작성

## 실행 방법 (터미널 2개)

```bash
# 터미널 1 — server 폴더에서 파이썬 서버 실행
cd server && uv run python -m http.server 8000

# 터미널 2 — 프로젝트 폴더에서 React 실행
npm install
npm run dev
```

## 구조

- `server/api/movies.json` — 영화 4편 데이터 (Vite 프록시로 `/api` → `http://127.0.0.1:8000`)
- `src/types.ts` — Genre, AgeRating, ShowStatus, Movie, CastMember, Review + LoadStatus, ViewMode, ReviewInput
- `src/utils/movie.ts` — 상영 시간, 평균 평점, 배지 클래스, 별점 함수
- `src/hooks/useFavorites.ts` — 찜 목록 + localStorage 저장
- `src/components/` — Header, SearchBar, GenreFilter, MovieList, MovieCard, MovieDetail, MovieInfo, Synopsis, CastList, ReviewList, ReviewForm, Footer
- `src/App.tsx` — 상태 관리 + 목록/상세 화면 전환
