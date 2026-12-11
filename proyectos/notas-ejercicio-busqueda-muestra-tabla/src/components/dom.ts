import type { Product } from "../types/product";

export function getElement<T extends Element>(selector: string, type: new () => T): T {
  const element = document.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`No se encuentra ${selector} o no es del tipo esperado`);
  }
  return element;
}

export function createCard(p: Product): HTMLLIElement {
  //creo li
  const li = document.createElement("li")
  li.classList.add("card")
  if (p.stock === 0) li.classList.add("card-agotado")
  //crep name
  const name = document.createElement("span")
  name.textContent = p.name
  //creo price
  const price = document.createElement("span")
  price.classList.add("card-price")
  price.textContent = `${p.price} €`

  li.append(name, price)
  return li
}

export function getTotalPrice(products: readonly Product[]): HTMLLIElement {
  const li = document.createElement("li")
  li.classList.add("card")

  const name = document.createElement("span")
  name.textContent = "Total:"

  const total = document.createElement("span")
  const totalPrice = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  total.classList.add("total-price")
  total.textContent = `${totalPrice} €`

  li.append(name, total)
  return li
}



export function creatSearchNav(input: HTML, button: HTMLButtonElement)
