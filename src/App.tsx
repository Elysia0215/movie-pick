// App: 컴포넌트를 가져와서 조립만 담당
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import CastList from "./components/CastList";
import ReviewList from "./components/ReviewList";
import RecommendedMovies from "./components/RecommendedMovies";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-5 py-12">
        <MovieInfo />
        <Synopsis />
        <CastList />
        <ReviewList />
        <RecommendedMovies />
      </main>
      <Footer />
    </div>
  );
}
