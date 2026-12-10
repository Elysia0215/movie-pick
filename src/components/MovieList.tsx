// 영화 목록: movies.map으로 카드 나열
import type { Movie } from "../types";
import MovieCard from "./MovieCard";

type Props = {
  movies: Movie[]; // 검색·필터 끝난 목록
  favoriteIds: number[];
  emptyText: string; // 결과 0개일 때 문구
  onSelect: (id: number) => void;
  onToggleFavorite: (id: number) => void;
};

export default function MovieList({ movies, favoriteIds, emptyText, onSelect, onToggleFavorite }: Props) {
  // 결과 0개
  if (movies.length === 0) {
    return <p className="py-20 text-center text-stone-400">{emptyText}</p>;
  }

  return (
    // 모바일 1열 / 태블릿(sm) 2열 / 데스크톱(lg) 4열
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          isFavorite={favoriteIds.includes(movie.id)}
          onSelect={onSelect}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
