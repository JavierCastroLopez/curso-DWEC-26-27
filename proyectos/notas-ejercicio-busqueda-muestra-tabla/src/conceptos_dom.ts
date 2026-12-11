
// A. El dato

import { products } from "./services/products";

state = { products: [{ id: 1, name: "raton", favorito=false }] }

  // B. El DOM

  < ul >
  <li>
  <span>Ratón 19.40 </span>
    < button data - action == "favorite" data - id="1" > Favorito < /button> / / data - es un data set con la clave y valor que yo elija
      < button data - action="delete" data - id="1" > Borrar </button>
        </li>
        < li >
        <span>Teclado 26.40 </span>
          < button data - action == "favorite" data - id="2" > Favorito < /button> / / data - es un data set con la clave y valor que yo elija
            < button data - action="delete" data - id="2" > Borrar </button>
              </li>
  ......
</ul>

//Para añadir un data-set a un nodo u objeto del dom, usamos objeto.dataset.nombreDelDataset

button.dataset.action = "favorite"
button.dataset.id = "1"

// C. El Listener -> escucha, y lo colocamos casi siempre en un nodo padre que englobe a todos los hijos que quiero escuchar

const list = document.getElementById("lista-productos")

list.addEventListener("click", (event) => {  //"event" o "e" son lo mismo
  //esto se ejecutara solo cuando se produzca el evento
}

//closest -> MUY IMPORTANTE. Simboliza el objeto mas proximo ... que tenga tal cosa (<busca lo que escriba aqui>)
const button = event.target.closest.("button[data-action]") // ALTAMENTE IMPORTANTE. Simboliza el objeto mas proximo quei tenga tal cosa (<lo que escribo aqui es lo que busco>)i

const id = Number(button.dataset.id)

if (button.dataset.action === "favorite") {
  //llamo a una funcion que cambia el valor que tenga ese boton. A la funcion la llamare con el nombre Dispatch
  dispatch({ type: "favorite", id }) // hacer el cambio
}

function dispatch(action: Action): void {
  state = reducer(state, action)// -> cambia el dato en la DATA principal
  render() // -> renderizo todo con la nueva data (repintamos el nodo por pantalla)
}


