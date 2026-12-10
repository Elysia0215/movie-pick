// 영화 포스터 + 기본 정보 + 찜 버튼 (1차 컴포넌트 재사용 → props로 영화 받기)
import type { Movie } from "../types";
import { formatRuntime, getAgeRatingBadge, getAverageRating, getStatusBadge } from "../utils/movie";

type Props = {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

export default function MovieInfo({ movie, isFavorite, onToggleFavorite }: Props) {
  const average = getAverageRating(movie.reviews); // 리뷰 바뀌면 다시 계산됨

  return (
    <section className="flex flex-col gap-8 md:flex-row md:items-end">
      {/* 포스터 */}
      <img
        src={movie.poster}
        alt={`${movie.title} 포스터`}
        className="mx-auto w-60 shrink-0 rounded-2xl shadow-2xl md:mx-0 md:w-72"
      />

      {/* 기본 정보 */}
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusBadge(movie.status)}`}>
            {movie.status}
          </span>
          <span className="text-sm text-stone-400">{movie.genres.join(" · ")}</span>
        </div>

        <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">{movie.title}</h2>
        <p className="mt-1 text-lg text-stone-400">{movie.originalTitle}</p>

        {/* 정보 박스 4개 */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-xs text-stone-400">관람 등급</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-white">
              <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${getAgeRatingBadge(movie.ageRating)}`}>
                {movie.ageRating}
              </span>
              {movie.ageRating === "ALL" ? "전체 관람가" : `${movie.ageRating}세 이상`}
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-xs text-stone-400">상영 시간</p>
            <p className="mt-2 font-semibold text-white">{formatRuntime(movie.runtime)}</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-xs text-stone-400">개봉일</p>
            <p className="mt-2 font-semibold text-white">{movie.releaseDate}</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-4">
            <p className="text-xs text-stone-400">평균 평점</p>
            <p className="mt-2 font-semibold text-amber-400">
              {movie.reviews.length === 0 ? "리뷰 없음" : `★ ${average} / 5`}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {/* 찜 버튼: 카드 하트랑 같은 favoriteIds 상태 사용 */}
          <button
            onClick={() => onToggleFavorite(movie.id)}
            className={`cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold ${
              isFavorite ? "bg-rose-500 text-white hover:bg-rose-600" : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            {isFavorite ? "♥ 찜 해제" : "♡ 찜하기"}
          </button>
          <p className="text-sm text-stone-400">
            감독 <span className="font-medium text-stone-200">{movie.director}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
