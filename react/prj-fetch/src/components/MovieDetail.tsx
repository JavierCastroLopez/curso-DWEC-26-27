import { useEffect, useState } from "react";
import { API_URL, getMovie } from "../services/moviesApi";
import type { Movie } from "../types/movies";

type MovieDetailProps = {
  id: number;
  onClose: () => void;
};

function MovieDetail({ id, onClose }: MovieDetailProps) {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    getMovie(id, controller.signal)
      .then((data) => setMovie(data))
      .catch((err) => {
        if (!controller.signal.aborted)
          setError(err instanceof Error ? err.message : "Error desconocido");
      });
    return () => controller.abort();
  }, [id]);

  return (
    <aside className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Detalle</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800"
          >
            Volver
          </button>
        </div>
        {error && (
          <p className="p-4 text-red-600 text-sm bg-red-50 border border-red-100 rounded-b-xl">{error}</p>
        )}
        {!error && movie && (
          <div className="p-6 space-y-4">
            <img
              src={`${API_URL}${movie.poster_path}`}
              alt={`Pelicula: ${movie.title}`}
              className="w-full h-64 object-cover rounded-lg mb-2"
            />
            <h2 className="text-2xl font-bold text-slate-900">{movie.title}</h2>
            <p className="text-slate-600">
              Estreno: {movie.release_date} 📅 — Nota:{" "}
              <span className="font-semibold">{movie.vote_average.toFixed(1)}</span>
            </p>
            <p className="text-slate-700">{movie.overview}</p>
          </div>
        )}
      </div>
    </aside>
  );
}

export default MovieDetail;
