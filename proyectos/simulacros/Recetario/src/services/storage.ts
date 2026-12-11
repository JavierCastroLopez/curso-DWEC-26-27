import type { Recipe } from "../types/recipe";

const VITE_STORAGE_KEY = import.meta.env.VITE_STORAGE_KEY ?? "examen:recipes";

export function loadRecipes(): Recipe[] | null {
  const text = localStorage.getItem(VITE_STORAGE_KEY);
  if (text === null) return null;
  try {
    const data = JSON.parse(text);
    return data;
  } catch {
    return null;
  }
}

export function saveRecipes(recipes: readonly Recipe[]): boolean {
  try {
    const data = JSON.stringify(recipes);
    localStorage.setItem(VITE_STORAGE_KEY, data);
    return true;
  } catch (error) {
    console.log("Error guardando los datos: " + error);
  }
  return false;
}
