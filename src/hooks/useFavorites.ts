// 찜 목록 커스텀 훅 (kant-cafe useCart랑 같은 방식)
import { useEffect, useState } from "react";

const FAVORITES_KEY: string = "movie-pick-favorites"; // localStorage 키 이름

// 시작할 때 저장값 읽기 (없으면 빈 배열)
function loadFavorites(): number[] {
  const saved = localStorage.getItem(FAVORITES_KEY);
  return saved ? JSON.parse(saved) : [];
}

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<number[]>(loadFavorites);

  // favoriteIds가 바뀔 때마다 저장
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch (e) {
      console.warn("찜 저장 실패", e);
    }
  }, [favoriteIds]);

  // 찜 토글: 있으면 빼고(filter), 없으면 추가([...prev, id])
  function toggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  }

  return { favoriteIds, toggleFavorite };
}
