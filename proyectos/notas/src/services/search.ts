import type { SearchItem } from "../types/search";
import { products } from "./products";
import { students } from "./students";

export const searchItems: readonly SearchItem[] = [
  ...products.map(
    (p) =>
      ({
        id: p.id,
        name: p.name,
        kind: "product",
        detail: `${p.price} € (stock: ${p.stock})`,
      }) as SearchItem
  ),
  ...students.map(
    (s) =>
      ({
        id: s.name,
        name: s.name,
        kind: "student",
        detail: `Nota: ${s.grade}`,
      }) as SearchItem
  ),
];

export function filterItems(query: string): SearchItem[] {
  const q = query.toLowerCase().trim();
  if (!q) return [...searchItems];
  return searchItems.filter((item) => item.name.toLowerCase().includes(q));
}
