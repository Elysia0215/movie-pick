// 출연진 (2차: 복사한 카드 → map으로 변경)
import type { CastMember } from "../types";

type Props = {
  cast: CastMember[];
};

export default function CastList({ cast }: Props) {
  return (
    <section>
      <h3 className="mb-4 text-2xl font-bold text-white">출연진</h3>

      {cast.length === 0 && <p className="text-stone-400">출연진 정보가 없습니다.</p>}

      {/* 모바일 2열, md부터 4열 */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {cast.map((person) => (
          <div key={person.name} className="rounded-2xl bg-white/5 p-5 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-2xl font-bold text-stone-900">
              {person.name[0]}
            </div>
            <p className="mt-3 font-semibold text-white">{person.name}</p>
            <p className="text-sm text-stone-400">{person.role}</p>
            <p className={`mt-2 text-xs ${person.isLead ? "text-amber-400" : "text-stone-500"}`}>
              {person.isLead ? "주연" : "조연"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
