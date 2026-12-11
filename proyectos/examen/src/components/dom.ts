// @author Javier Castro López
// @fecha 20/11/2026
// @modelo A
// Bloque C · Componentes: funciones que reciben datos y DEVUELVEN un elemento.
// No leen el estado ni añaden nada a la página (eso lo hace main.ts).
// Los nombres, parámetros y tipos de retorno son obligatorios: escribe el cuerpo.
// El HTML exacto que debe generar cada una está al principio de style.css.

import { DIFFICULTIES } from "../services/trails";
import type { Trail } from "../types/trail";

// Busca un elemento con querySelector y comprueba que es del tipo pedido.
// Si no existe o no es de ese tipo, lanza un Error con un mensaje claro.
export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error("No se encuentra " + element + " o no es del tipo " + type);
  }
  return element;
}

// <h1> con el texto recibido.
export function createTitle(text: string): HTMLHeadingElement {
  const element = document.createElement("h1");
  element.textContent = text;
  return element;
}

// <input type="search"> con placeholder "Buscar por nombre o provincia".
export function createSearchInput(): HTMLInputElement {
  const element = document.createElement("input");
  element.type = "search";
  element.name = "search";
  element.placeholder = "Buscar por nombre o provincia";
  return element;
}

// <form> con cinco <label>Texto <control></label> (name: name, province, km,
// elevation y difficulty) y un <button type="submit">Añadir ruta</button>.
// El <select> de dificultad lleva una opción "Elige..." con valor "" y una por
// cada valor de DIFFICULTIES (impórtalo de ../services/trails).
// El <p> del error NO va aquí: lo añade main.ts.
export function createTrailForm(): HTMLFormElement {
  const element = document.createElement("form");

  const nameLabel = document.createElement("label");
  nameLabel.textContent = "Nombre ";
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.name = "name";
  nameLabel.appendChild(nameInput);

  const provinceLabel = document.createElement("label");
  provinceLabel.textContent = "Provincia ";
  const provinceInput = document.createElement("input");
  provinceInput.type = "text";
  provinceInput.name = "province";
  provinceLabel.appendChild(provinceInput);

  const kmLabel = document.createElement("label");
  kmLabel.textContent = "Distancia (km) ";
  const kmInput = document.createElement("input");
  kmInput.type = "number";
  kmInput.name = "km";
  kmInput.step = "any";
  kmLabel.appendChild(kmInput);

  const elevationLabel = document.createElement("label");
  elevationLabel.textContent = "Desnivel (m) ";
  const elevationInput = document.createElement("input");
  elevationInput.type = "number";
  elevationInput.name = "elevation";
  elevationInput.step = "any";
  elevationLabel.appendChild(elevationInput);

  const difficultyLabel = document.createElement("label");
  difficultyLabel.textContent = "Dificultad ";
  const difficultySelect = document.createElement("select");
  difficultySelect.name = "difficulty";

  const placeholderOption = document.createElement("option");
  placeholderOption.value = "";
  placeholderOption.textContent = "Elige...";
  difficultySelect.appendChild(placeholderOption);

  for (const difficulty of DIFFICULTIES) {
    const option = document.createElement("option");
    option.value = difficulty;
    option.textContent = difficulty;
    difficultySelect.appendChild(option);
  }

  difficultyLabel.appendChild(difficultySelect);

  const submitButton = document.createElement("button");
  submitButton.type = "submit";
  submitButton.textContent = "Añadir ruta";

  element.append(
    nameLabel,
    provinceLabel,
    kmLabel,
    elevationLabel,
    difficultyLabel,
    submitButton
  );

  return element;
}

// <ul class="trails"> vacía: render() la rellenará.
export function createList(): HTMLUListElement {
  const element = document.createElement("ul");
  element.className = "trails";
  return element;
}

// Un dato del panel: <p><span>etiqueta</span><strong>valor</strong></p>
export function createStat(label: string, value: string): HTMLParagraphElement {
  const element = document.createElement("p");

  const span = document.createElement("span");
  span.textContent = label;

  const strong = document.createElement("strong");
  strong.textContent = value;

  element.append(span, strong);
  return element;
}

// La tarjeta de una ruta: <li data-id data-difficulty> con img, strong, span,
// small y dos botones (toggle y delete). Mira la tabla del enunciado.
export function createTrailCard(trail: Trail): HTMLLIElement {
  const li = document.createElement("li");

  const img = document.createElement("img");
  img.src = trail.image;
  img.alt = trail.name;

  const strong = document.createElement("strong");
  strong.textContent = trail.name;

  const small = document.createElement("small");
  small.textContent = trail.difficulty;

  const span = document.createElement("span");
  span.textContent = `${trail.province} · ${trail.km} km · ${trail.elevation}`;

  const btnToggle = document.createElement("button");
  btnToggle.textContent = trail.done ? "Hecha" : "Pendiente";
  btnToggle.ariaPressed = trail.done ? "true" : "false";

  const btnDelete = document.createElement("button");
  btnDelete.textContent = "Borrar";

  li.append(img, strong, small, span, btnToggle, btnDelete);
  return li;
}
