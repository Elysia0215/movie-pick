// 상단 헤더: 로고 + 목록 / 찜(n) 탭
type Props = {
  favoriteCount: number; // 찜한 영화 수
  onlyFavorites: boolean; // 찜 탭 선택 여부
  onShowAll: () => void; // 목록 탭 클릭
  onShowFavorites: () => void; // 찜 탭 클릭
};

export default function Header({ favoriteCount, onlyFavorites, onShowAll, onShowFavorites }: Props) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-stone-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        {/* 로고: 누르면 목록으로 */}
        <button onClick={onShowAll} className="cursor-pointer text-xl font-black tracking-widest text-amber-400">
          MOVIE <span className="text-white">PICK</span>
        </button>

        {/* 탭: 선택된 탭은 노란 배경 (삼항 연산자) */}
        <nav className="flex gap-2 text-sm">
          <button
            onClick={onShowAll}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-semibold ${!onlyFavorites ? "bg-amber-400 text-stone-900" : "text-stone-400 hover:text-white"}`}
          >
            목록
          </button>
          <button
            onClick={onShowFavorites}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-semibold ${onlyFavorites ? "bg-amber-400 text-stone-900" : "text-stone-400 hover:text-white"}`}
          >
            찜 ({favoriteCount})
          </button>
        </nav>
      </div>
    </header>
  );
}
