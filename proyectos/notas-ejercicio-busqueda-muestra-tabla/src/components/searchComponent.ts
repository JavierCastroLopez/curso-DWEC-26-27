export function createSearchBar(): {
  input: HTMLInputElement;
  button: HTMLButtonElement;
} {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Buscar por nombre...";

  const button = document.createElement("button");
  button.textContent = "🔎 Buscar";

  return { input, button };
}
