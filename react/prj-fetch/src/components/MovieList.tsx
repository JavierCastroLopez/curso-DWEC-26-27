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
    <section>
      <search>
        <form>
          <div>
            <label>Buscar por titulo</label>
            <input id="q" name="q" type="search" />
          </div>
          <button type="submit">Buscar</button>
        </form>
      </search>
      <p>{movies.length} películas</p>

      <ul>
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
