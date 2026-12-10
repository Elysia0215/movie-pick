// 영화 카드: 포스터 · 제목 · 장르·시간 · 평균 평점 · 찜 하트
import type { MouseEvent } from "react";
import type { Movie } from "../types";
import { formatRuntime, getAverageRating } from "../utils/movie";

type Props = {
  movie: Movie;
  isFavorite: boolean; // 찜했는지
  onSelect: (id: number) => void; // 카드 클릭 → 상세
  onToggleFavorite: (id: number) => void; // 하트 클릭 → 찜 토글
};

export default function MovieCard({ movie, isFavorite, onSelect, onToggleFavorite }: Props) {
  // 하트 클릭: 카드 클릭(상세 이동)까지 같이 실행되지 않게 막기
  function handleHeart(e: MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
    onToggleFavorite(movie.id);
  }

  return (
    <article
      onClick={() => onSelect(movie.id)}
      className="cursor-pointer overflow-hidden rounded-2xl bg-white/5 transition hover:-translate-y-1 hover:bg-white/10"
    >
      {/* 포스터 + 아래쪽 그라데이션 위에 제목 */}
      <div className="relative">
        <img src={movie.poster} alt={`${movie.title} 포스터`} className="aspect-[3/4] w-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12">
          <p className="font-bold text-white">{movie.title}</p>
        </div>
      </div>

      <div className="p-4">
        <p className="text-sm text-stone-400">
          {movie.genres.join(" · ")} · {formatRuntime(movie.runtime)}
        </p>

        <div className="mt-3 flex items-center justify-between">
          {/* 리뷰 0개면 "리뷰 없음" */}
          {movie.reviews.length === 0 ? (
            <span className="text-sm font-semibold text-amber-400">리뷰 없음</span>
          ) : (
            <span className="text-sm font-semibold text-amber-400">★ {getAverageRating(movie.reviews)}</span>
          )}

          <button
            onClick={handleHeart}
            className={`cursor-pointer text-2xl leading-none ${isFavorite ? "text-rose-500" : "text-stone-500 hover:text-rose-400"}`}
            aria-label={isFavorite ? "찜 해제" : "찜하기"}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        </div>
      </div>
    </article>
  );
}
