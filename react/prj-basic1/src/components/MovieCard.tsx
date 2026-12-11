import type { Movie } from "../types/movie";
type MovieCardProps = {
  movie: Movie;
};

function MovieCard({ movie }: MovieCardProps) {
  const isTop = movie.rating >= 8;

  return (
    <article className="rounded-xl bg-white p-5 shadow-small ring-1 ring-slate-300 transition hover:shadow-lg">
      <h2 className="text-lg font-semibold text-slate-900"> {movie.title} </h2>
      <p className="text-sm text-slate-500">
        {" "}
        Duracion:{movie.minutes} minutos | Genero:{movie.genre} | Año:
        {movie.year}{" "}
      </p>
      <p className="mt-3 text 2xl font-bold text-indigo-700">
        {" "}
        Rating: {movie.rating.toFixed(2)}{" "}
      </p>
      {isTop && (
        <span className="mt-2 inline-block rounded-full bg-amber-200 px-3 pi-1 text-cs font-medium text-amber-800">
          Recomendada
        </span>
      )}
    </article>
  );
}

export default MovieCard;
