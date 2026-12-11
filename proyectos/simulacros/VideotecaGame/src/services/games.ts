//------
// Ejercicio 1 · Videoteca de juegos
// ---------------------------------------------------------------------

import type { Game } from "../types/game";


export const initialGames: readonly Game[] = [
  { id: 1, title: "Hollow Knight", plataform: "PC", played: true },
  { id: 2, title: "Mario Kart 8", plataform: "Switch", played: true },
  { id: 3, title: "Celeste", plataform: "PC", played: false },
  { id: 4, title: "Zelda: Tears of the Kingdom", plataform: "Switch", played: false },
  { id: 5, title: "Stardew Valley", plataform: "PC", played: false },
];

