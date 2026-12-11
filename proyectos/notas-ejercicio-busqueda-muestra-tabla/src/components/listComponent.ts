import type { SearchItem } from "../types/search";

export function createListContainer(): HTMLUListElement {
  const ul = document.createElement("ul");
  ul.classList.add("results-list");
  return ul;
}

export function renderList(
  container: HTMLUListElement,
  items: readonly SearchItem[]
): void {
  container.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.name} (${item.kind}) - ${item.detail}`;
      return li;
    })
  );
}
