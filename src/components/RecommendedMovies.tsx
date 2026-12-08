// 추천 영화 컴포넌트 (movies[1] ~ movies[3])
import { movies } from "../data/movies";
import { formatRuntime, getAgeRatingBadge, getStatusBadge } from "../utils/movie";

export default function RecommendedMovies() {
  return (
    <section id="recommend">
      <h3 className="mb-4 text-2xl font-bold text-white">이런 영화는 어때요?</h3>
      {/* 모바일 1열, sm부터 3열 */}
      <div className="grid gap-6 sm:grid-cols-3">
        {/* 추천 카드 1 */}
        <article className="overflow-hidden rounded-2xl bg-white/5">
          <img src={movies[1].poster} alt={`${movies[1].title} 포스터`} className="aspect-[2/3] w-full object-cover" />
          <div className="p-4">
            <div className="flex items-center gap-2">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${getAgeRatingBadge(movies[1].ageRating)}`}>
                {movies[1].ageRating}
              </span>
              <h4 className="font-bold text-white">{movies[1].title}</h4>
            </div>
            <p className="mt-2 text-sm text-stone-400">
              {movies[1].genres.join(" · ")} · {formatRuntime(movies[1].runtime)}
            </p>
            <p className="mt-2 text-sm text-stone-300">{movies[1].synopsis}</p>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${getStatusBadge(movies[1].status)}`}>
              {movies[1].status}
            </span>
          </div>
        </article>

        {/* 추천 카드 2 */}
        <article className="overflow-hidden rounded-2xl bg-white/5">
          <img src={movies[2].poster} alt={`${movies[2].title} 포스터`} className="aspect-[2/3] w-full object-cover" />
          <div className="p-4">
            <div className="flex items-center gap-2">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${getAgeRatingBadge(movies[2].ageRating)}`}>
                {movies[2].ageRating}
              </span>
              <h4 className="font-bold text-white">{movies[2].title}</h4>
            </div>
            <p className="mt-2 text-sm text-stone-400">
              {movies[2].genres.join(" · ")} · {formatRuntime(movies[2].runtime)}
            </p>
            <p className="mt-2 text-sm text-stone-300">{movies[2].synopsis}</p>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${getStatusBadge(movies[2].status)}`}>
              {movies[2].status}
            </span>
          </div>
        </article>

        {/* 추천 카드 3 */}
        <article className="overflow-hidden rounded-2xl bg-white/5">
          <img src={movies[3].poster} alt={`${movies[3].title} 포스터`} className="aspect-[2/3] w-full object-cover" />
          <div className="p-4">
            <div className="flex items-center gap-2">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${getAgeRatingBadge(movies[3].ageRating)}`}>
                {movies[3].ageRating}
              </span>
              <h4 className="font-bold text-white">{movies[3].title}</h4>
            </div>
            <p className="mt-2 text-sm text-stone-400">
              {movies[3].genres.join(" · ")} · {formatRuntime(movies[3].runtime)}
            </p>
            <p className="mt-2 text-sm text-stone-300">{movies[3].synopsis}</p>
            <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${getStatusBadge(movies[3].status)}`}>
              {movies[3].status}
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}
