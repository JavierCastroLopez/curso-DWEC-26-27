import { useEffect, useState } from "react";
import type { Movie } from "./types/movies";
import { getMovies } from "./services/moviesApi";
import { PacmanLoader } from "react-spinners";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetail";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //estado que guarde el id que seleccione (porsi lo necesito)
  const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    //dentro de la funcion se puede poner async, ahi arriba no
    const controller = new AbortController();
    async function load(): Promise<void> {
      try {
        const data = await getMovies(controller.signal);
        setMovies(data);
      } catch (error) {
        if (controller.signal.aborted)
          return setError(
            error instanceof Error ? error.message : "Error, en la conexion",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    load();
    return () => controller.abort();
  }, []);

  function handleDelete(id: number): void {
    setMovies((moviesPrev) => moviesPrev.filter((movie) => movie.id !== id));
  }
  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <main className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Cartelera</h1>
        {loading && (
          <div className="flex justify-center my-8">
            <PacmanLoader color="#f59e0b" />
          </div>
        )}
        {!loading &&
          !error &&
          (selectedId === null ? (
            <MovieList
              movies={movies}
              onSelected={setSelectedId}
              onDelete={handleDelete}
            />
          ) : (
            <MovieDetails id={selectedId} onClose={() => setSelectedId(null)} />
          ))}
      </main>
    </div>
  );
}

export default App;
