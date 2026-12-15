import type { Movie } from "../types/movies";

type MovieListV0Props = {
  movies: Movie[];
  onSelected: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieListV0({ movies, onSelected, onDelete }: MovieListV0Props) {
  return (
    <section className="p-4 max-w-2xl mx-auto">
      <form className="mb-4 flex gap-2">
        <label className="text-sm font-medium">Buscar por título</label>
        <input
          id="q"
          name="q"
          type="search"
          className="flex-1 border rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700">
          Buscar
        </button>
      </form>

      <p className="mb-4 text-sm">{movies.length} películas</p>

      <ul className="grid gap-4">
        {movies.map((movie) => (
          <li key={movie.id} className="border rounded p-3">
            <button
              type="button"
              onClick={() => onSelected(movie.id)}
              className="w-full text-left mb-2"
            >
              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                className="w-24 h-32 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold">{movie.title}</h3>
                <p className="text-xs text-gray-600">
                  {movie.release_date.slice(0, 4)} — {movie.vote_average.toFixed(1)}
                </p>
              </div>
            </button>
            <button
              type="button"
              onClick={() => onDelete(movie.id)}
              aria-label={`Eliminar ${movie.title}`}
              className="text-xs text-red-600 hover:underline"
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default MovieListV0;
