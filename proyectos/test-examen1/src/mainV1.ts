import { createList, createProductItem, createSearchInput, createTitle, getElement } from './components/dom'
import { initialProducts } from './services/products'
import './style.css'
import type { Product } from './types/product'

//DECLARACION VARIABLES
const app = getElement("#app", HTMLDivElement)
const miNombre = createTitle("Javier CL")

//creamos el input y la lista
const searchInput = createSearchInput();
const list = createList();

//DECLARACION FUNCIONES



//INICIO DE LA APP
//app.append(miNombre, searchInput, list)
app.append(miNombre)
app.append(createTitle("Productos:"), searchInput, list)

//HAvemos un map de cada producto <li>
//y usaremos replaceChilden para reemplazar todos los elementos que tenga la lista (list)

//list.replaceChildren(...initialProducts.map(createProductItem))


// a pintar los productos que recibo :D
function paint(products: readonly Product[]): void {
  const items = products.map((producto) => {
    const item = createProductItem(producto)
    return item
  })
  list.replaceChildren(...items)
}

// funcion que se ejecuta con cada pulsacion de tecla que le de
searchInput.addEventListener("input", () => {
  const text = searchInput.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  paint(initialProducts.filter((p) => p.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(text)))
})

paint(initialProducts)


