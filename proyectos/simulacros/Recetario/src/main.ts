import { createForm } from "./components/createForm";
import { createTitle } from "./components/createTitle";
import { createUL } from "./components/createUL";
import { createRecipeLI } from "./components/createRecipeLI";
import { getElement } from "./components/getElements";
import { initialRecipes } from "./services/recipes";
import { loadRecipes, saveRecipes } from "./services/storage";
import type { AppState } from "./types/AppState";

const app = getElement("#app", HTMLDivElement);

const title = createTitle("Recetario", "h1");

const checkboxLabel = document.createElement("label");
checkboxLabel.textContent = "Solo vegetarianas";
const checkbox = document.createElement("input");
checkbox.type = "checkbox";
checkbox.checked = false;
checkboxLabel.prepend(checkbox);

const form = createForm();
const ul = createUL();

const counter = document.createElement("p");
const storageMessage = document.createElement("p");

let state: AppState = {
  recipes: loadRecipes() ?? initialRecipes,
  vegetarianOnly: false,
};

app.append(title, checkboxLabel, form, counter, storageMessage, ul);

function render(): void {
  checkbox.checked = state.vegetarianOnly;
  const visible = state.vegetarianOnly
    ? state.recipes.filter(r => r.vegetarian)
    : state.recipes;

  const items = visible.map(r => createRecipeLI(r, deleteRecipe));
  ul.replaceChildren(...items);

  const avg = visible.length
    ? Math.round(visible.reduce((sum, r) => sum + r.minutes, 0) / visible.length)
    : 0;

  counter.textContent = visible.length
    ? `${visible.length} recetas · tiempo medio: ${avg} min`
    : "0 recetas";
}

function addRecipe(name: string, minutes: number, vegetarian: boolean): void {
  const lastID = state.recipes.reduce((max, r) => (r.id > max ? r.id : max), 0);
  state = {
    ...state,
    recipes: [...state.recipes, { id: lastID + 1, name, minutes, vegetarian }],
  };
  saveRecipes(state.recipes);
  render();
}

function deleteRecipe(id: number): void {
  state = {
    ...state,
    recipes: state.recipes.filter(r => r.id !== id),
  };
  saveRecipes(state.recipes);
  render();
}

checkbox.addEventListener("change", () => {
  state = { ...state, vegetarianOnly: checkbox.checked };
  render();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("name") ?? "").trim();
  const minutesStr = String(data.get("minutes") ?? "").trim();
  const vegetarian = data.has("vegetarian");

  if (name === "") {
    storageMessage.textContent = "Escribe el nombre de la receta";
    return;
  }

  const minutes = Number(minutesStr);
  if (!Number.isInteger(minutes) || minutes <= 0) {
    storageMessage.textContent = "Los minutos deben ser un número entero mayor que 0";
    return;
  }

  storageMessage.textContent = "";
  form.reset();
  addRecipe(name, minutes, vegetarian);
});

// INICIO DE LA APP
render();
