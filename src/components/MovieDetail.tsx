// 상세 화면: ← 목록으로 + 1차 소개 페이지 컴포넌트들 + 리뷰 폼
import type { Movie, ReviewInput } from "../types";
import MovieInfo from "./MovieInfo";
import Synopsis from "./Synopsis";
import CastList from "./CastList";
import ReviewList from "./ReviewList";
import ReviewForm from "./ReviewForm";

type Props = {
  movie: Movie;
  isFavorite: boolean;
  myReviewIds: number[];
  onBack: () => void;
  onToggleFavorite: (id: number) => void;
  onAddReview: (movieId: number, input: ReviewInput) => void;
};

export default function MovieDetail({ movie, isFavorite, myReviewIds, onBack, onToggleFavorite, onAddReview }: Props) {
  return (
    <div className="flex flex-col gap-16">
      <div className="flex flex-col gap-8">
        <button
          onClick={onBack}
          className="w-fit cursor-pointer rounded-xl bg-white/5 px-4 py-2 text-sm text-stone-300 ring-1 ring-white/10 hover:bg-white/10"
        >
          ← 목록으로
        </button>
        <MovieInfo movie={movie} isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />
      </div>
      <Synopsis synopsis={movie.synopsis} />
      <CastList cast={movie.cast} />
      <div className="flex flex-col gap-6">
        <ReviewList reviews={movie.reviews} myReviewIds={myReviewIds} />
        {/* 폼에서 받은 입력값 + 이 영화 id를 App으로 */}
        <ReviewForm onAdd={(input) => onAddReview(movie.id, input)} />
      </div>
    </div>
  );
}
