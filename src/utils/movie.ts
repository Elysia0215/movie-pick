// 영화 정보 가공 함수 모음
import type { AgeRating, Review, ShowStatus } from "../types";

// 1) 상영 시간: 분(number) → "1시간 39분"(string)
export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60); // 몫 = 시간
  const rest = minutes % 60; // 나머지 = 분
  return `${hours}시간 ${rest}분`;
}

// 2) 평균 평점: 리뷰 배열 → 소수 첫째 자리 숫자
export function getAverageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0; // 리뷰 없으면 0 (0으로 나누기 방지)

  let total: number = 0;
  for (const review of reviews) {
    total += review.rating; // 평점 하나씩 더하기
  }
  return Math.round((total / reviews.length) * 10) / 10; // 4.25 → 42.5 → 43 → 4.3
}

// 3) 등급 배지: 관람 등급 → 배지 색 클래스
export function getAgeRatingBadge(rating: AgeRating): string {
  if (rating === "ALL") return "bg-emerald-500 text-white";
  if (rating === "12") return "bg-sky-500 text-white";
  if (rating === "15") return "bg-amber-400 text-stone-900";
  return "bg-rose-600 text-white"; // 19
}

// 4) 상영 상태 배지: 삼항 연산자로 클래스 선택
export function getStatusBadge(status: ShowStatus): string {
  return status === "상영중"
    ? "bg-rose-500 text-white"
    : status === "상영예정"
      ? "bg-violet-500 text-white"
      : "bg-stone-600 text-stone-300";
}

// 5) 별점: 숫자 → "★★★★☆"
export function getStars(rating: number): string {
  const full = Math.round(rating); // 반올림한 개수만큼 ★
  return "★".repeat(full) + "☆".repeat(5 - full);
}
