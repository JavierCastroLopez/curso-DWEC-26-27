export function createSearchInput(): HTMLInputElement {
  const element = document.createElement("input");
  element.type = "search";
  element.placeholder = "Buscar por titulo o plataforma";
  return element;
}
