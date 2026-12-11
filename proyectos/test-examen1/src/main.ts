import { createFooter, createList, createProductItem, createSearchInput, createTitle, getElement } from './components/dom';
import { initialProducts } from './services/products';
import './style.css';
import type { Product } from './types/product';

// ------------DECLARACION VARIABLES------------
const app = getElement("#app", HTMLDivElement);
const miNombre = createTitle("Javier CL");

//creamos el input y la lista
const searchInput = createSearchInput();
const list = createList();
const footer = createFooter("Javier CL");


interface AppState {
  products: readonly Product[];
  search: string;
}
// ------------DECLARACION FUNCIONES------------



function deleteProduct(id: number): void {
  state = { ...state, products: state.products.filter(p => p.id !== id) };
  render();
}

function toogle(id: number): void {
  state = {
    ...state, products: state.products.map((p) =>
      p.id === id ? { ...p, favorite: !p.favorite } : p, "")
  };
  //Crear una funcion que guarde en el localStorage
}

// Render de la libreta y la copia en pantalla
function render(): void {
  const text = state.search.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const visible = state.products.filter((p) => p.name.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "".includes(text));
  const items = visible.map((product) => createProductItem(product, toogle, deleteProduct);

  list.replaceChildren(...items);
}


// ------------INICIO DE LA APP------------
//app.append(miNombre, searchInput, list)
app.append(miNombre);
app.append(createTitle("Productos:"), searchInput, list);
app.append(footer);

//libreta original

// 1.- Estado de la libreta. La creamos con let para que sea variable
let state: AppState = { products: initialProducts, search: "" };



searchInput.addEventListener("input", () => {
  state = { ...state, search: searchInput.value };
  render();
});


render();



/*
1. Tipos        | ¿Como es?
2. Datos        | ¿Con que empiezo?
3. Componentes  | ¿Como se dibuja cada uno?
4. Estado       | ¿Que puede cambiar?
5. render()     | Estado -> Pantalla
6. Eventos      | Cambio el estado -> render()
*/

state = {
  ...state, products: state.products.map((p) =>
    p.favorite ? x : y)
};
//buttonFav.style.filter = ("grayscale(1) opacity(0.6)");

render();
  });



return item;
});

list.replaceChildren(...items);
}

//


render();






item.querySelector("button")?.addEventListener("click", () => {
  // AHORA SI que cambiamos la libreta y copiamos otra vez
});

item.querySelector("buttonNoFav")?.addEventListener("click", () => {
  toogle(product.id);
});

deleteProduct(product.id);


