// ① Union 타입 3개 — 정해진 값만 들어올 수 있게 제한
export type Genre = "SF" | "드라마" | "로맨스" | "판타지" | "스릴러" | "애니메이션" | "코미디" | "액션";

export type AgeRating = "ALL" | "12" | "15" | "19"; // 전체 / 12세 / 15세 / 청소년관람불가

export type ShowStatus = "상영중" | "상영예정" | "상영종료";

// ② 객체 타입 3개
export type CastMember = {
  name: string; // 배우 이름
  role: string; // 배역 이름
  isLead: boolean; // 주연 여부
};

export type Review = {
  id: number;
  author: string; // 작성자 닉네임
  rating: number; // 평점 (1~5)
  content: string; // 리뷰 내용
  date: string; // 작성일 (YYYY-MM-DD)
};

export type Movie = {
  id: number;
  title: string; // 한글 제목
  originalTitle: string; // 영문 제목
  poster: string; // 포스터 이미지 경로
  genres: Genre[]; // 장르 여러 개 → Genre 배열
  ageRating: AgeRating;
  status: ShowStatus;
  releaseDate: string; // 개봉일 (YYYY-MM-DD)
  runtime: number; // 상영 시간 (분)
  director: string;
  synopsis: string; // 줄거리
  cast: CastMember[]; // 출연진 목록
  reviews: Review[]; // 리뷰 목록
};

// ── 2차 미션 추가 ──

// 불러오기 상태: 로딩 중 / 성공 / 실패
export type LoadStatus = "loading" | "success" | "error";

// 지금 보이는 화면: 목록 / 상세
export type ViewMode = "list" | "detail";

// 리뷰 작성 폼 입력값 (id·date는 코드가 만들어서 제외)
export type ReviewInput = {
  author: string; // 닉네임
  rating: number; // 별점 1~5
  content: string; // 리뷰 내용
};
