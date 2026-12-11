// @author Javier Castro López
// @fecha 20/11/2026
// @modelo A
// Bloque A · Código heredado con 5 errores de tipo.
// Corrige cada error SIN usar any, as ni // @ts-ignore, y deja encima de cada
// corrección un comentario de una línea que explique el motivo.

export interface Hiker {
  name: string;
  age: number;
  email?: string;
}

//faltaba por declarar la constante age
export const guide: Hiker = { name: "Lucía", age: 18 };

//El numero 12 estaba puesto como string
export const groupSize: number = 12;


//No se comprobaba si email estaba declarado
export function emailDomain(hiker: Hiker): string {
  return hiker.email ? hiker.email.split("@")[1] : "";
}

//Faltaba el valor inicial de sum
export function totalAge(hikers: Hiker[]): number {
  return hikers.reduce((sum, hiker) => sum + hiker.age, 0);
}

//No estaba tipado el hiker que se pasa como parametro
export function hikerLabel(hiker: Hiker) {
  return `${hiker.name} (${hiker.age} años)`;
}
