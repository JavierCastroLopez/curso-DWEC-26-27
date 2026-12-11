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
    <aside>
      <button type="button" onClick={onClose}>
        Volver
      </button>
      {error && <p>{error}</p>}
      {!error && movie && (
        <div>
          <img
            src={`${API_URL}${movie.poster_path}`}
            alt={`Pelicula: ${movie.title}`}
            width={200}
            height={300}
          />
          <div>
            <h2>{movie.title}</h2>
            <p>
              Estreno: {movie?.release_date} 📅 --- Nota:{" "}
              {movie?.vote_average.toFixed(2)}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}

export default MovieDetail;
