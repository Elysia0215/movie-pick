// 영화 포스터 + 기본 정보 컴포넌트
import { movies } from "../data/movies";
import { formatRuntime, getAgeRatingBadge, getAverageRating, getStatusBadge } from "../utils/movie";

export default function MovieInfo() {
  const movie = movies[0]; // 메인 영화 = 0번
  const average = getAverageRating(movie.reviews); // 평균 평점 함수 결과

  return (
    <section id="info" className="flex flex-col gap-8 md:flex-row md:items-end">
      {/* 포스터: 모바일은 가운데, md(768px~)부터 왼쪽 */}
      <img
        src={movie.poster}
        alt={`${movie.title} 포스터`}
        className="mx-auto w-60 shrink-0 rounded-2xl shadow-2xl md:mx-0 md:w-72"
      />

      {/* 기본 정보 */}
      <div className="flex-1">
        {/* 상영 상태 배지 + 장르 */}
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusBadge(movie.status)}`}>
            {movie.status}
          </span>
          <span className="text-sm text-stone-400">{movie.genres.join(" · ")}</span>
        </div>

        <h2 className="mt-4 text-4xl font-black text-white md:text-5xl">{movie.title}</h2>
        <p className="mt-1 text-lg text-stone-400">{movie.originalTitle}</p>

        {/* 정보 박스 4개: 모바일 2열, sm부터 4열 */}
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
            <p className="mt-2 font-semibold text-amber-400">★ {average} / 5</p>
          </div>
        </div>

        <p className="mt-6 text-sm text-stone-400">
          감독 <span className="font-medium text-stone-200">{movie.director}</span>
        </p>
      </div>
    </section>
  );
}
