// @author Javier Castro López
// @fecha 20/11/2026
// @modelo A
// Bloque F · Guardar y cargar la lista en localStorage.

import type { Trail } from "../types/trail";

const KEY = "examen-modelo-a:trails"; // clave obligatoria

// Guarda la lista como texto JSON con la clave KEY.
export function saveTrails(trails: readonly Trail[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(trails));
  } catch {
    console.log("No se ha podido guardar en el localStorage");
  }
}

// Devuelve la lista guardada, o null si no hay nada, si el JSON está roto
// (try/catch) o si lo guardado no es un array (Array.isArray).
export function loadTrails(): Trail[] | null {
  try {
    const tr = localStorage.getItem(KEY);
    if (tr === null) {
      return null;
    }
    return JSON.parse(tr);
  } catch (error) {
    console.log("No se ha podido cargar del local storage: " + error);
    return null;
  }
}

