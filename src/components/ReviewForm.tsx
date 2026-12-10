// 리뷰 작성 폼: 닉네임 · 별점 · 내용
import { useState } from "react";
import type { SubmitEvent } from "react";
import type { ReviewInput } from "../types";

type Props = {
  onAdd: (input: ReviewInput) => void; // 등록 버튼 → 부모(App)에게 입력값 전달
};

export default function ReviewForm({ onAdd }: Props) {
  // 입력값 상태 (value + onChange)
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [errorMsg, setErrorMsg] = useState(""); // 안내 문구

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault(); // 새로고침 막기

    // 빈 값 검증
    if (!author.trim() || !content.trim()) {
      setErrorMsg("닉네임과 리뷰 내용을 모두 입력해 주세요.");
      return;
    }

    onAdd({ author: author.trim(), rating, content: content.trim() });

    // 등록 후 폼 초기화
    setAuthor("");
    setRating(5);
    setContent("");
    setErrorMsg("");
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-dashed border-amber-400/60 bg-white/5 p-5">
      <p className="mb-3 font-bold text-white">리뷰 남기기</p>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          className="rounded-xl border border-white/10 bg-stone-900 px-4 py-2.5 text-sm text-white placeholder:text-stone-500 focus:border-amber-400 focus:outline-none sm:w-56"
          placeholder="닉네임"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <select
          className="rounded-xl border border-white/10 bg-stone-900 px-4 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none sm:w-36"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))} // select 값은 문자열 → 숫자로
        >
          <option value={5}>★★★★★ 5</option>
          <option value={4}>★★★★☆ 4</option>
          <option value={3}>★★★☆☆ 3</option>
          <option value={2}>★★☆☆☆ 2</option>
          <option value={1}>★☆☆☆☆ 1</option>
        </select>
      </div>

      <textarea
        className="mt-3 w-full rounded-xl border border-white/10 bg-stone-900 px-4 py-3 text-sm text-white placeholder:text-stone-500 focus:border-amber-400 focus:outline-none"
        rows={3}
        placeholder="리뷰 내용을 입력하세요"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {/* 안내 문구: 있을 때만 */}
      {errorMsg && <p className="mt-2 text-sm text-rose-400">{errorMsg}</p>}

      <button className="mt-3 cursor-pointer rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-amber-300">
        리뷰 등록
      </button>
    </form>
  );
}
