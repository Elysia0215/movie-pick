// 출연진 컴포넌트 (반복 카드는 이번 미션 조건대로 복사해서 직접 작성)
import { movies } from "../data/movies";

export default function CastList() {
  const cast = movies[0].cast; // 메인 영화 출연진 배열

  return (
    <section id="cast">
      <h3 className="mb-4 text-2xl font-bold text-white">출연진</h3>
      {/* 모바일 2열, md부터 4열 */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {/* 출연진 카드 1 */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-2xl font-bold text-stone-900">
            {cast[0].name[0]}
          </div>
          <p className="mt-3 font-semibold text-white">{cast[0].name}</p>
          <p className="text-sm text-stone-400">{cast[0].role}</p>
          <p className={`mt-2 text-xs ${cast[0].isLead ? "text-amber-400" : "text-stone-500"}`}>
            {cast[0].isLead ? "주연" : "조연"}
          </p>
        </div>

        {/* 출연진 카드 2 */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-2xl font-bold text-stone-900">
            {cast[1].name[0]}
          </div>
          <p className="mt-3 font-semibold text-white">{cast[1].name}</p>
          <p className="text-sm text-stone-400">{cast[1].role}</p>
          <p className={`mt-2 text-xs ${cast[1].isLead ? "text-amber-400" : "text-stone-500"}`}>
            {cast[1].isLead ? "주연" : "조연"}
          </p>
        </div>

        {/* 출연진 카드 3 */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-2xl font-bold text-stone-900">
            {cast[2].name[0]}
          </div>
          <p className="mt-3 font-semibold text-white">{cast[2].name}</p>
          <p className="text-sm text-stone-400">{cast[2].role}</p>
          <p className={`mt-2 text-xs ${cast[2].isLead ? "text-amber-400" : "text-stone-500"}`}>
            {cast[2].isLead ? "주연" : "조연"}
          </p>
        </div>

        {/* 출연진 카드 4 */}
        <div className="rounded-2xl bg-white/5 p-5 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-2xl font-bold text-stone-900">
            {cast[3].name[0]}
          </div>
          <p className="mt-3 font-semibold text-white">{cast[3].name}</p>
          <p className="text-sm text-stone-400">{cast[3].role}</p>
          <p className={`mt-2 text-xs ${cast[3].isLead ? "text-amber-400" : "text-stone-500"}`}>
            {cast[3].isLead ? "주연" : "조연"}
          </p>
        </div>
      </div>
    </section>
  );
}
