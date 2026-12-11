import type { Product } from "../types/product";

/**
 *  Función que comprueba si existe y es del tipo pedido
 * @param selector Descripción
 * @param type Descripción
 * @returns Descripción
 */
export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error("Error en el selector de tipo");
  }
  return element;
}


//Componente 1: recibe un texto y devuelve un <h1>
/**
 *  Funcion que recibe un texto y lo devuelve en un H1
 * @param text String a convertir
 * @returns string pasado como parametro en formato H1
 */
export function createTitle(text: string): HTMLHeadingElement {
  const title = document.createElement("h1");
  title.textContent = text;
  return title;
}

//Componente 2:
/**
 *  Funcion que crea una barra de busquedad
 * @returns Barra que devuelve
 */
export function createSearchInput(): HTMLInputElement {
  const input = document.createElement("input");
  input.type = "search";
  input.placeholder = "Buscar Producto...";
  return input;
}

//Componente 3: Un <ul> vacio
/**
 *  Funcion que crea objetos ul
 * @returns objeto ul
 */
export function createList(): HTMLUListElement {
  return document.createElement("ul");
}

//Componente 4: Recibe un producto y devuelve su li bonito
/**
 *  Funcion que crea los Items del producto en un li
 * @param product Producto del que se crea el item
 * @returns objeto li bonito, precioso y funcional
 */
export function createProductItem(product: Product): HTMLLIElement {
  const item = document.createElement("li");
  const text = document.createElement("span");
  const button = document.createElement("button");
  const buttonFav = document.createElement("button");
  text.textContent = (`${product.name} --- ${product.price.toFixed(2)} €`);
  buttonFav.textContent = ("⭐");
  buttonFav.style.filter = ("grayscale(1) opacity(0.6)");
  button.type = "submit";
  button.textContent = "Borrar";
  item.append(text, button, buttonFav);
  return item;
}

//Componente 5: Recibe un string y devuelve un footer con ese string y la fecha actual

export function createFooter(txt: string): HTMLElement {
  const footer = document.createElement("footer");
  const text = document.createElement("span");
  const d: Date = new Date();

  text.textContent = (`${txt} --- ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`);
  footer.style.color = "#FFFF00";
  footer.style.backgroundColor = "#0000FF";
  footer.append(text);
  return footer;
}
