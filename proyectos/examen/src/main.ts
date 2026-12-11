// @author Javier Castro López
// @fecha 20/11/2026
// @modelo A
// Estado, render() y eventos. Regla: un evento cambia el estado,
// guarda si cambia la lista y llama a render(). Nunca toca la pantalla.

import { createList, createSearchInput, createStat, createTitle, createTrailCard, createTrailForm, getElement } from "./components/dom";
//import { loadTrails } from "./services/storage";
import { initialTrails } from "./services/trails";
import "./style.css";
import type { AppState, Trail } from "./types/trail";
import { averageElevation, hardestTrail, searchTrails, totalKm, uniqueProvinces } from "./utils/stats";

// ---------------------------------------------------------------------
// Bloque C · Montaje: crea los elementos fijos y añádelos a #app UNA vez,
// en este orden: título, buscador, formulario (con su <p> de error al
// final), <p class="counter">, <section class="stats"> y la lista.
// ---------------------------------------------------------------------
const app = getElement("#app", HTMLDivElement);

const title = createTitle("Rutas de senderismo");
const search = createSearchInput();
const form = createTrailForm();
const formError = document.createElement("p");
const counter = document.createElement("p");
counter.className = "counter";
const statsSection = document.createElement("section");
statsSection.className = "stats";
const list = createList();
// ---------------------------------------------------------------------
// Bloque C · Estado: let state: AppState = { ... }
// ---------------------------------------------------------------------
let state: AppState = {
  trails: [...initialTrails],
  search: ""
};

app.append(title, search, form, formError, counter, statsSection, list);

// ---------------------------------------------------------------------
// Bloque C · render(): lista, contador y panel.
// ---------------------------------------------------------------------
function render() {

  const visible: Trail[] = searchTrails(state.trails, state.search);
  counter.textContent = `Mostrando ${visible.length} de ${state.trails.length} · Hechas: ${visible.filter((t) => t.done).length}`;

  const statsKM = createStat("Kilómetros", `${totalKm(visible)} km`);
  const statsDesnMed = createStat("Desnivel medio", `${averageElevation(visible)} m`);
  const statsHardTrail = createStat("Ruta mas dura", `${hardestTrail(visible)?.name ?? "-"}`);
  const statsProvinces = createStat("Provincias", `${uniqueProvinces(visible).length}`);

  statsSection.replaceChildren(statsKM, statsDesnMed, statsHardTrail, statsProvinces);

  list.replaceChildren();
  for (const t of visible) {
    const card = createTrailCard(t);
    list.append(card);
  }
}

// ---------------------------------------------------------------------
// Bloque D · Eventos de la lista (delegación) y buscador.
// ---------------------------------------------------------------------
search.addEventListener("input", () => {
  state.search = search.value;
  render();
});
// ---------------------------------------------------------------------
// Bloque E · Formulario de alta.
// ---------------------------------------------------------------------

// Al final: render();
render();
