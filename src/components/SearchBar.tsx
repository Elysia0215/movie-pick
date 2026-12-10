// 검색창: 입력할 때마다 keyword 갱신
type Props = {
  keyword: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ keyword, onChange }: Props) {
  return (
    <input
      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-stone-500 focus:border-amber-400 focus:outline-none sm:w-72"
      placeholder="🔍 영화 제목 검색"
      value={keyword}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
