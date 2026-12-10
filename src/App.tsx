// App: 상태(영화·검색·필터·선택·찜·리뷰)를 모아서 관리하고 화면을 나눔
import { useEffect, useState } from "react";
import type { Genre, LoadStatus, Movie, Review, ReviewInput, ViewMode } from "./types";
import { useFavorites } from "./hooks/useFavorites";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import MovieList from "./components/MovieList";
import MovieDetail from "./components/MovieDetail";
import Footer from "./components/Footer";

export default function App() {
  // ── 1) 서버에서 불러온 영화 + 불러오기 상태 ──
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

  // 영화 불러오기 (처음 + 다시 시도 버튼에서 사용)
  async function loadMovies() {
    let result: LoadStatus = "error"; // 기본은 실패, 성공하면 바꿈
    try {
      const res = await fetch("/api/movies.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`영화 요청 실패(${res.status})`); // 404 등
      const data: Movie[] = await res.json(); // 형식 오류면 여기서 catch로
      setMovies(data);
      result = "success";
    } catch (e) {
      console.error(e); // 서버 꺼짐 · 404 · 형식 오류
    } finally {
      setStatus(result); // 성공이든 실패든 마지막에 상태 확정
    }
  }

  // 화면이 처음 뜰 때 한 번만 실행 (빈 배열)
  useEffect(() => {
    loadMovies();
  }, []);

  // 다시 시도: 로딩 문구 보여주고 다시 불러오기
  function retry() {
    setStatus("loading");
    loadMovies();
  }

  // ── 2) 검색어 · 장르 · 찜 탭 (App에 둬서 상세 갔다 와도 유지) ──
  const [keyword, setKeyword] = useState("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  // ── 3) 상세로 볼 영화 id (null = 목록) ──
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const viewMode: ViewMode = selectedId === null ? "list" : "detail";

  // ── 4) 찜 (localStorage 저장은 훅 안에서) ──
  const { favoriteIds, toggleFavorite } = useFavorites();

  // ── 5) 내가 등록한 리뷰 id (노란 테두리용) ──
  const [myReviewIds, setMyReviewIds] = useState<number[]>([]);

  // 화면에 보여줄 목록: 상태로 저장하지 않고 렌더링 중에 계산
  const search = keyword.trim().toLowerCase(); // 영어 대소문자 무시
  const visibleMovies = movies.filter(
    (movie) =>
      (movie.title.toLowerCase().includes(search) || movie.originalTitle.toLowerCase().includes(search)) &&
      (genre === "전체" || movie.genres.includes(genre)) &&
      (!onlyFavorites || favoriteIds.includes(movie.id)),
  );

  // 선택한 영화 찾기 (없으면 undefined)
  const selectedMovie = movies.find((movie) => movie.id === selectedId);

  // 카드 클릭 → 상세
  function openDetail(id: number) {
    setSelectedId(id);
    window.scrollTo(0, 0); // 맨 위로
  }

  // 헤더 탭
  function showAll() {
    setOnlyFavorites(false);
    setSelectedId(null);
  }
  function showFavorites() {
    setOnlyFavorites(true);
    setSelectedId(null);
  }

  // 리뷰 등록: 원본 수정 X → 해당 영화만 새 객체로 교체
  function addReview(movieId: number, input: ReviewInput) {
    const newReview: Review = {
      id: Date.now(), // 겹치지 않는 숫자 id
      author: input.author,
      rating: input.rating,
      content: input.content,
      date: new Date().toISOString().slice(0, 10), // "2026-12-10"
    };
    setMovies((prev) =>
      prev.map((m) => (m.id === movieId ? { ...m, reviews: [...m.reviews, newReview] } : m)),
    );
    setMyReviewIds((prev) => [...prev, newReview.id]);
  }

  return (
    <div className="flex min-h-screen flex-col bg-stone-950 text-stone-100">
      <Header
        favoriteCount={favoriteIds.length}
        onlyFavorites={onlyFavorites}
        onShowAll={showAll}
        onShowFavorites={showFavorites}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        {/* 로딩 */}
        {status === "loading" && <p className="py-20 text-center text-stone-400">불러오는 중...</p>}

        {/* 에러 + 다시 시도 */}
        {status === "error" && (
          <div className="py-20 text-center">
            <p className="text-stone-300">영화를 불러오지 못했습니다</p>
            <button
              onClick={retry}
              className="mt-4 cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-amber-300"
            >
              다시 시도
            </button>
          </div>
        )}

        {/* 성공 + 목록 화면 */}
        {status === "success" && viewMode === "list" && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <SearchBar keyword={keyword} onChange={setKeyword} />
              <GenreFilter genre={genre} onChange={setGenre} />
            </div>
            <MovieList
              movies={visibleMovies}
              favoriteIds={favoriteIds}
              emptyText={onlyFavorites && favoriteIds.length === 0 ? "찜한 영화가 없습니다" : "검색 결과가 없습니다"}
              onSelect={openDetail}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        )}

        {/* 성공 + 상세 화면 */}
        {status === "success" && viewMode === "detail" &&
          (selectedMovie ? (
            <MovieDetail
              movie={selectedMovie}
              isFavorite={favoriteIds.includes(selectedMovie.id)}
              myReviewIds={myReviewIds}
              onBack={() => setSelectedId(null)}
              onToggleFavorite={toggleFavorite}
              onAddReview={addReview}
            />
          ) : (
            // 못 찾은 경우 (undefined)
            <div className="py-20 text-center">
              <p className="text-stone-300">영화를 찾을 수 없습니다</p>
              <button onClick={() => setSelectedId(null)} className="mt-4 cursor-pointer text-amber-400 underline">
                ← 목록으로
              </button>
            </div>
          ))}
      </main>

      <Footer />
    </div>
  );
}
