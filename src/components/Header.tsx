// 상단 헤더 컴포넌트: 로고 + 메뉴
export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-stone-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        {/* 로고 */}
        <h1 className="text-xl font-black tracking-widest text-amber-400">
          MOVIE <span className="text-white">PICK</span>
        </h1>
        {/* 메뉴: 모바일에선 숨기고(hidden) sm(640px~)부터 보이기 */}
        <nav className="hidden gap-6 text-sm text-stone-400 sm:flex">
          <a href="#info" className="hover:text-white">영화 정보</a>
          <a href="#cast" className="hover:text-white">출연진</a>
          <a href="#reviews" className="hover:text-white">리뷰</a>
          <a href="#recommend" className="hover:text-white">추천</a>
        </nav>
      </div>
    </header>
  );
}
