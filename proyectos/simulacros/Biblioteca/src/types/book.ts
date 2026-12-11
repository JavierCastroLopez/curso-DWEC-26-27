// PASO 1. Tipado
export interface Book {
  readonly id: number;
  cover: string;
  title: string;
  author: string;
  year: number;
  favorite: boolean;
}

export interface AppState {
  books: readonly Book[]; //lista completa de todos los libros SIN FILTRAR
  search: string; //lo que escribe el usuario en el buscador
}

