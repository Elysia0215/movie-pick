// 줄거리 컴포넌트
import { movies } from "../data/movies";

export default function Synopsis() {
  const movie = movies[0];

  return (
    <section>
      <h3 className="mb-4 text-2xl font-bold text-white">줄거리</h3>
      <p className="max-w-3xl leading-8 text-stone-300">{movie.synopsis}</p>
    </section>
  );
}
