// 리뷰 + 평균 평점 컴포넌트
import { movies } from "../data/movies";
import { getAverageRating, getStars } from "../utils/movie";

export default function ReviewList() {
  const reviews = movies[0].reviews;
  const average = getAverageRating(reviews); // 평균 평점 함수 결과

  return (
    <section id="reviews">
      <h3 className="mb-4 text-2xl font-bold text-white">관람객 리뷰</h3>
      {/* 모바일은 세로, lg(1024px~)부터 가로 배치 */}
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* 평균 평점 박스 */}
        <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl bg-amber-400 p-8 text-stone-900 lg:w-60">
          <p className="text-sm font-semibold">평균 평점</p>
          <p className="mt-1 text-6xl font-black">{average}</p>
          <p className="mt-2 text-xl tracking-widest">{getStars(average)}</p>
          <p className="mt-2 text-sm">리뷰 {reviews.length}개</p>
        </div>

        {/* 리뷰 카드: 모바일 1열, sm부터 2열 */}
        <div className="grid flex-1 gap-4 sm:grid-cols-2">
          {/* 리뷰 카드 1 */}
          <article className="rounded-2xl bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">{reviews[0].author}</span>
              <span className="text-amber-400">{getStars(reviews[0].rating)}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-300">{reviews[0].content}</p>
            <p className="mt-3 text-xs text-stone-500">{reviews[0].date}</p>
          </article>

          {/* 리뷰 카드 2 */}
          <article className="rounded-2xl bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">{reviews[1].author}</span>
              <span className="text-amber-400">{getStars(reviews[1].rating)}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-300">{reviews[1].content}</p>
            <p className="mt-3 text-xs text-stone-500">{reviews[1].date}</p>
          </article>

          {/* 리뷰 카드 3 */}
          <article className="rounded-2xl bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">{reviews[2].author}</span>
              <span className="text-amber-400">{getStars(reviews[2].rating)}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-300">{reviews[2].content}</p>
            <p className="mt-3 text-xs text-stone-500">{reviews[2].date}</p>
          </article>

          {/* 리뷰 카드 4 */}
          <article className="rounded-2xl bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">{reviews[3].author}</span>
              <span className="text-amber-400">{getStars(reviews[3].rating)}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-stone-300">{reviews[3].content}</p>
            <p className="mt-3 text-xs text-stone-500">{reviews[3].date}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
