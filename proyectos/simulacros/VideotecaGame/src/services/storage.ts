import type { Game } from "../types/game";

const VITE_STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY ?? "examen:games";

export function loadGames(): Game[] | null {
  const text = localStorage.getItem(VITE_STORAGE_KEY);
  if (text === null) return null;
  try {
    const data = JSON.parse(text);
    return data;
  } catch {
    return null;
  }
}

export function saveGames(games: readonly Game[]): boolean {
  try {
    const data = JSON.stringify(games);
    localStorage.setItem(VITE_STORAGE_KEY, data);
    return true;
  } catch (error) {
    console.log("Error guardando los datos: " + error);
  }
  return false;
}
