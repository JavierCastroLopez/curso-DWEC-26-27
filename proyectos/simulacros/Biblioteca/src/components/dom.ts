// vamos a construir las piezas que aparecer por pantalla

import type { Book } from "../types/book";

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error("No se encontro el elemento");
  }
  return element;
}

/**
 *  Recibe un texto con su tipo, y genera un Heading del tipo indiciado
 * @param text Texto a escribir
 * @param type Tipo del texto
 * @returns Heading con el texto y el tipo pasados como parametro
 */
export function createTitle(text: string, type: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"): HTMLHeadingElement {
  const title = document.createElement(type);
  title.textContent = text;
  return title;
}


export function createSearchInput(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar por titulo o autor...";
  return input;
}

export function createUL(): HTMLUListElement {
  const uList = document.createElement("ul");
  uList.className = "catalog";
  return uList;
}

export function createBookForm(): HTMLFormElement {
  const form = document.createElement("form");
  form.noValidate = true; // evitamos los avisos por defectos de html5. Creare mis propios avisos


  const inputTitle = document.createElement("input");
  inputTitle.name = "title";
  inputTitle.placeholder = "titulo";
  inputTitle.required = true;
  inputTitle.type = "text";

  const inputAuthor = document.createElement("input");
  inputAuthor.name = "author";
  inputAuthor.placeholder = "autor";
  inputAuthor.required = true;
  inputAuthor.type = "text";

  const inputYear = document.createElement("input");
  inputYear.name = "year";
  inputYear.type = "number";
  inputYear.required = true;
  inputYear.placeholder = "Año";

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Añadir";

  form.append(inputTitle, inputAuthor, inputYear, button);

  return form;
}

export function createBookItem(
  book: Book,
  onToggleFav: (id: number) => void,
  onDelete: (id: number) => void,
): HTMLLIElement {

  const item = document.createElement("li");

  const cover = document.createElement("img");
  cover.src = book.cover;
  cover.alt = `Portada de ${book.title}`;

  const title = document.createElement("strong");
  title.textContent = book.title;

  const details = document.createElement("span");
  details.textContent = `${book.author} - ${book.year}`;

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.textContent = book.favorite ? "★ Favorito" : "☆ No Favorito";
  favButton.addEventListener("click", () => onToggleFav(book.id));

  const delButton = document.createElement("button");
  delButton.type = "button";
  delButton.textContent = "Borrar";
  delButton.addEventListener("click", () => onDelete(book.id));

  item.append(cover, title, details, favButton, delButton);

  return item;
}

