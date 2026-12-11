import { API_URL } from "../services/moviesApi";
import type { Movie } from "../types/movies";

type MovieCardProp = {
  movie: Movie;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};
function MovieCard({ movie, onSelect, onDelete }: MovieCardProp) {
  return (
    <li>
      <button onClick={() => onSelect(movie.id)}>
        <img
          src={`${API_URL}${movie.poster_path}`}
          alt="Pelis"
          width={300}
          height={400}
        />
        <div>
          <h3> {movie.title}</h3>
          <p>
            {movie.release_date.slice(0, 4)} -- {movie.vote_average.toFixed(1)}
          </p>
        </div>
      </button>
      <div>
        <button
          type="button"
          onClick={() => onDelete(movie.id)}
          aria-label={`Eliminar ${movie.title} de la lista`}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}
export default MovieCard;
