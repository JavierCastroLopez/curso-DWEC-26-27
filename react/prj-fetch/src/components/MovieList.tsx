//Listar todas las peliculas que sacamos de la API.

import type { Movie } from "../types/movies";
import MovieCard from "./MovieCard";

//Debe tener un tipado de las peliculas
type MovieListProps = {
  movies: Movie[];
  onSelected: (id: number) => void;
  onDelete: (id: number) => void;
};

function MovieList({ movies, onSelected, onDelete }: MovieListProps) {
  //getMovies().then((data) => setMovies(data));
  // hook cuando cargo el componente: useEffect

  //Lo que quiero hacer cuando se carga el componente según las depencias
  //Tengo 3 opciones
  //  1- No poner dependencias -> (nada tras la coma) -> se ejecuta siempre que se carga el componente, y con cualquier cambio en el estado
  //  2- Poner array de dependencias vacio -> [] -> se ejecuta solo una vez, al cargar el componente por primera vez
  //  3- Poner array de dependencias con valores separados por comas -> [a,b,c] -> se ejecuta al cargar el componente y cada vez que una de las variables de las dependencias cambia

  return (
    <section className="space-y-6">
      <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
        <div className="flex-1">
          <label htmlFor="q" className="block text-sm font-medium text-slate-700 mb-1">
            Buscar por título
          </label>
          <input
            id="q"
            name="q"
            type="search"
            className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Título de la película"
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
          Buscar
        </button>
      </form>
      <p className="text-sm text-slate-600">{movies.length} películas</p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSelect={onSelected}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
}

export default MovieList;
