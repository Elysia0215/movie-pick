// 장르 필터 버튼
import type { Genre } from "../types";

// 버튼으로 보여줄 장르 목록 ("전체" + Genre)
const GENRES: (Genre | "전체")[] = ["전체", "애니메이션", "판타지", "로맨스", "코미디"];

type Props = {
  genre: Genre | "전체"; // 지금 선택된 장르
  onChange: (genre: Genre | "전체") => void;
};

export default function GenreFilter({ genre, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {GENRES.map((g) => (
        <button
          key={g}
          onClick={() => onChange(g)}
          // 선택된 버튼만 노란색 (삼항 연산자로 클래스 선택)
          className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold ${
            genre === g ? "bg-amber-400 text-stone-900" : "bg-white/5 text-stone-300 ring-1 ring-white/10 hover:bg-white/10"
          }`}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
