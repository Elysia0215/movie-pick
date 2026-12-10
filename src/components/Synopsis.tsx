// 줄거리
type Props = {
  synopsis: string;
};

export default function Synopsis({ synopsis }: Props) {
  return (
    <section>
      <h3 className="mb-4 text-2xl font-bold text-white">줄거리</h3>
      <p className="max-w-3xl leading-8 text-stone-300">{synopsis}</p>
    </section>
  );
}
