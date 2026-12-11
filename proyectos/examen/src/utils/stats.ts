// @author Javier Castro López
// @fecha 20/11/2026
// @modelo A
// Bloque B · Funciones de cálculo. NO cambies los nombres ni los parámetros:
// se corrigen ejecutándolas con datos de prueba.
// Son puras: no tocan el DOM, no leen el estado y no modifican la lista.
// Cada función devuelve ahora un valor provisional para que la app arranque.

import type { Trail } from "../types/trail";

// B1 · Suma de los km de todas las rutas. Lista vacía: 0.
export function totalKm(trails: readonly Trail[]): number {
  let totalKM: number = 0;

  totalKM = trails.reduce((sum, t) => sum + t.km, 0);

  return totalKM;
}

// B2 · Desnivel medio redondeado al entero más cercano. Lista vacía: 0.
// Documentación JSDoc obligatoria (bloque A).
/**
 *  Funcion que recibe una lista de rutas, y devuelve el promedio del desnivel
 * @param trails lista de rutas
 * @returns Media de desnivel
 */
export function averageElevation(trails: readonly Trail[]): number {
  let averElev: number = 0;
  const filt = [...trails];
  averElev = Math.round(filt.reduce((sum, t) => sum + t.elevation, 0) / trails.length);

  return averElev;
}

// B3 · La ruta con más desnivel. Empate: la primera. Lista vacía: undefined.
// Documentación JSDoc obligatoria (bloque A).
/**
 *  Funcion que recibe una lista de rutas y devuelve el desnivel mas alto
 * @param trails lista de rutas
 * @returns Desnivel mas alto
 */
export function hardestTrail(trails: readonly Trail[]): Trail | undefined {
  const filt = [...trails];
  return filt.reduce<Trail | undefined>((hardest, t) => {
    if (hardest === undefined || t.elevation > hardest.elevation) {
      return t;
    }
    return hardest;
  }, undefined);
}

// B4 · Rutas cuyo nombre o provincia contienen el texto, sin distinguir
// mayúsculas e ignorando los espacios del principio y del final. Texto vacío: todas.
export function searchTrails(trails: readonly Trail[], text: string): Trail[] {
  const query = text.trim().toLowerCase();
  if (query === "") {
    return [...trails];
  }

  return trails.filter(
    (t) =>
      t.name.toLowerCase().includes(query) ||
      t.province.toLowerCase().includes(query)
  );
}

// B5 · Provincias sin repetir (usa un Set), ordenadas alfabéticamente.
export function uniqueProvinces(trails: readonly Trail[]): string[] {
  const filt: Set<string> = new Set();
  trails.map((t) => filt.add(t.province));
  //filt.
  return [...filt];
}
