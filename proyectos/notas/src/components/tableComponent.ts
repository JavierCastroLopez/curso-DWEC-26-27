import type { SearchItem } from "../types/search";

export function createTable(): HTMLTableElement {
  const table = document.createElement("table");
  table.classList.add("results-table");

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  for (const header of ["Nombre", "Tipo", "Detalle"]) {
    const th = document.createElement("th");
    th.textContent = header;
    headRow.append(th);
  }
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement("tbody");
  table.append(tbody);

  return table;
}

export function renderTable(
  table: HTMLTableElement,
  items: readonly SearchItem[]
): void {
  const tbody = table.querySelector("tbody");
  if (!(tbody instanceof HTMLTableSectionElement)) {
    throw new Error("Falta el tbody de la tabla");
  }
  tbody.replaceChildren(
    ...items.map((item) => {
      const tr = document.createElement("tr");
      const tdName = document.createElement("td");
      tdName.textContent = item.name;
      const tdKind = document.createElement("td");
      tdKind.textContent = item.kind;
      const tdDetail = document.createElement("td");
      tdDetail.textContent = item.detail;
      tr.append(tdName, tdKind, tdDetail);
      return tr;
    })
  );
}
