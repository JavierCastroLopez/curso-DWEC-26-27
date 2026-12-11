//Simulacro 1 · Videoteca

import { createForm } from "./components/createForm";
import { createGameItem } from "./components/createGameItem";
import { createSearchInput } from "./components/createSearchInput";
import { createTitle } from "./components/createTitle";
import { createUL } from "./components/createUL";
import { getElement } from "./components/getElement";
import { initialGames } from "./services/games";
import { loadGames, saveGames } from "./services/storage";
import type { AppState } from "./types/AppState";

const app = getElement("#app", HTMLDivElement);

const title = createTitle("Mis Juegos", "h1");
const searchInput = createSearchInput();
const form = createForm();
const counter = document.createElement("p");
const ul = createUL();

const formError = document.createElement("p");
formError.setAttribute("role", "alert");
formError.tabIndex = -1;
form.append(formError);

const storageMessage = document.createElement("p");

let state: AppState = {
  games: loadGames() ?? initialGames,
  search: ""
};


app.append(title, searchInput, form, counter, storageMessage, ul);

// RENDER
function render(): void {
  const text = state.search.trim().toLowerCase();
  const visible = state.games.filter(
    g => g.title.toLowerCase().trim().includes(text) || g.plataform.toLowerCase().trim().includes(text)
  );
  const items = visible.map(g => createGameItem(g, tooglePlayed, deleteGame));
  ul.replaceChildren(...items);

  counter.textContent = `Jugados: ${state.games.filter(g => g.played).length} de ${state.games.length}`;
}

//FUNCIONES

function tooglePlayed(id: number): void {
  state = {
    ...state,
    games: state.games.map((g) => g.id === id ? { ...g, played: !g.played } : g)
  };
  persistentBook();
  render();
}

function deleteGame(id: number): void {
  state = {
    ...state,
    games: state.games.filter(g => g.id !== id)
  };
  persistentBook();
  render();
}

function persistentBook(): void {
  storageMessage.textContent = saveGames(state.games) ? "" : "No se ha podido guardar en el local storage";
}

//EVENTOS
searchInput.addEventListener("input", () => {
  state = { ...state, search: searchInput.value };
  render();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const gameName = String(data.get("tittle") ?? "").trim();
  const gamePlat = String(data.get("plataform") ?? "").trim();

  if (gameName === "") {
    formError.textContent = "Escribe el titulo del juego";
    formError.focus();
    return;
  }

  if (gamePlat === "") {
    formError.textContent = "Elije una plataforma para el juego";
    formError.focus();
    return;
  }

  formError.textContent = "";
  form.reset();

  let lastID = state.games.reduce((max, g) => (g.id > max ? g.id : max), 0);
  const id = lastID + 1;
  state = {
    ...state, games: [...state.games, {
      id,
      title: gameName,
      plataform: gamePlat,
      played: false,
    }]
  };
  render();
});

//INICIO DE LA APP
render();
