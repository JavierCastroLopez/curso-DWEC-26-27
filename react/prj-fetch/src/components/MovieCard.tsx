import { API_URL } from "../services/moviesApi";
import type { Movie } from "../types/movies";

type MovieCardProp = {
  movie: Movie;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};
function MovieCard({ movie, onSelect, onDelete }: MovieCardProp) {
  return (
    <li className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow">
      <button
        type="button"
        onClick={() => onSelect(movie.id)}
        className="w-full mb-3"
      >
        <img
          src={`${API_URL}${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-120 object-cover rounded-md"
          loading="lazy"
        />
        <div>
          <h3 className="font-semibold text-slate-900 line-clamp-1">{movie.title}</h3>
          <p className="text-xs text-slate-500 mt-1">
            {movie.release_date.slice(0, 4)} — {movie.vote_average.toFixed(1)}
          </p>
        </div>
      </button>
      <button
        type="button"
        onClick={() => onDelete(movie.id)}
        aria-label={`Eliminar ${movie.title} de la lista`}
        className="text-xs text-red-600 hover:text-red-800 hover:underline"
      >
        Eliminar
      </button>
    </li>
  );
}
export default MovieCard;
