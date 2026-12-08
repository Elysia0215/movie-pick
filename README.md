# 🎬 MOVIE PICK

CH2 1차 미션 · React + TypeScript + Tailwind CSS로 만든 정적 영화 소개 페이지

## 실행

```bash
npm install
npm run dev
```

## 구조

- `src/types.ts` — Union 타입 3개(Genre, AgeRating, ShowStatus) + 객체 타입 3개(Movie, CastMember, Review)
- `src/data/movies.ts` — 영화 4편 (메인 1 + 추천 3)
- `src/utils/movie.ts` — 상영 시간, 평균 평점, 등급 배지 등 가공 함수
- `src/components/` — Header, MovieInfo, Synopsis, CastList, ReviewList, RecommendedMovies, Footer
- `src/App.tsx` — 컴포넌트 조립
