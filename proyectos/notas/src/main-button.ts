import { createCard, getElement, getTotalPrice } from "./components/dom";
import { products } from "./services/products";
import "./style.css"
import { mountClickCounter } from "./utils/counter";

const app = getElement("#products", HTMLDivElement);

const ulProducts = document.createElement("ul");
// for (const p of products) {
//   ulProducts.append(createCard(p))
// }

//godmode
// ulProducts.append(...products.map(createCard))
ulProducts.append(...products.map(createCard));;



//añadir otro li que muestre el precio total
ulProducts.append(getTotalPrice(products));

app.append(ulProducts)


/*
 * .append  -> Guarda al final
 * .prepend -> al principio
 * .before  -> justo antes de
 * .after   -> justo despues de
 * .replaceWith(nuevo) -> en lugar de
*/

/*
 * EJERCICIO
 * Crear una funcion que genere etiquetas con el texto que le paso como parametro.
 * Crear un contador de clicks usando button y etiqueta
 * Crear un boton para reiniciar el contador
*/

//Ejercicio 1




//Ejercicio 2

const section = document.createElement("section")
const btnClicks = document.createElement("button")
const btnReset = document.createElement("button")

btnClicks.textContent = "Clicks: 0"
btnReset.textContent = "Reset"

section.append(btnClicks)
section.append(btnReset)


const hr = document.createElement("hr")
app.append(hr)

app.append(section)
mountClickCounter(btnClicks, btnReset)

// Quiero un main en el que haya un buscador de productos y estudiantes por nombre
// Crear main-find.ts
// 
