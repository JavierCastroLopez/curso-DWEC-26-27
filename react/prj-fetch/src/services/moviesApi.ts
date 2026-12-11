//Funciones que se traen la data de la api:
//

import type { Movie, MoviesResponse } from "../types/movies";

export const API_URL = "http://192.168.50.119:1492";

//funcion que se trae la data, ASINCRONA
export async function getMovies(signal: AbortSignal): Promise<Movie[]> {
  try {
    const response = await fetch(`${API_URL}/api/movies`);
    if (!response.ok) throw new Error("Error");

    const data: MoviesResponse = await response.json();
    return data.results;
  } catch (error) {
    console.error(`Error al realizar la petición ${error}`);
    return [];
  } finally {
    console.log("Peticion de peliculas finalizadas");
  }
}

export async function getMovie(
  id: number,
  signal: AbortSignal,
): Promise<Movie> {
  const response = await fetch(`${API_URL}/api/movies/${id}`, { signal });
  if (!response.ok)
    throw new Error(`Error ${response.status} : Pelicula no encontrada`);
  const movie: Movie = await response.json();
  return movie;
}

export function getMoviesThen(): Promise<Movie[] | string> {
  return fetch(`${API_URL}/api/movies`)
    .then((response) => {
      if (!response.ok) throw new Error("Error");
      return response.json() as Promise<MoviesResponse>;
    })
    .then((data: MoviesResponse) => data.results)
    .catch((error) => {
      console.log(`Error al realizar la peticiún ${error}`);
      throw error;
    })
    .finally(() => {
      console.log("Peticion de peliculas finalizadas");
    });
}
