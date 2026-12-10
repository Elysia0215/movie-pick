// 리뷰 + 평균 평점 (2차: map + 방금 등록한 리뷰는 노란 테두리)
import type { Review } from "../types";
import { getAverageRating, getStars } from "../utils/movie";

type Props = {
  reviews: Review[];
  myReviewIds: number[]; // 내가 방금 등록한 리뷰 id들
};

export default function ReviewList({ reviews, myReviewIds }: Props) {
  const average = getAverageRating(reviews);

  return (
    <section>
      <h3 className="mb-4 text-2xl font-bold text-white">관람객 리뷰</h3>
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* 평균 평점 박스 */}
        <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl bg-amber-400 p-8 text-stone-900 lg:w-60">
          <p className="text-sm font-semibold">평균 평점</p>
          <p className="mt-1 text-6xl font-black">{reviews.length === 0 ? "-" : average}</p>
          <p className="mt-2 text-xl tracking-widest">{getStars(average)}</p>
          <p className="mt-2 text-sm">리뷰 {reviews.length}개</p>
        </div>

        {/* 리뷰 카드 */}
        <div className="grid flex-1 content-start gap-4 sm:grid-cols-2">
          {reviews.length === 0 && <p className="text-stone-400">아직 리뷰가 없어요. 첫 리뷰를 남겨 주세요!</p>}

          {reviews.map((review) => (
            <article
              key={review.id}
              // 방금 등록한 리뷰면 노란 테두리
              className={`rounded-2xl bg-white/5 p-5 ${myReviewIds.includes(review.id) ? "ring-2 ring-amber-400" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">{review.author}</span>
                <span className="text-amber-400">{getStars(review.rating)}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-stone-300">{review.content}</p>
              <p className="mt-3 text-xs text-stone-500">{review.date}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
