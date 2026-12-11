// test-examen-v4 · Mi biblioteca
// Empieza por src/types/book.ts (paso 1) y sigue la hoja del enunciado.
import { createBookForm, createBookItem, createSearchInput, createTitle, createUL, getElement } from "./components/dom";
import { DEFAULT_COVER, initialBooks } from "./services/books";
import { loadBooks, saveBooks } from "./services/storage";
import "./style.css";
import type { AppState } from "./types/book";

const app = getElement("#app", HTMLDivElement);

const title = createTitle("Mi biblioteca | JCL", "h1");
const searchInput = createSearchInput();
const form = createBookForm();
const counter = document.createElement("p");
const ul = createUL();

const formError = document.createElement("p");
formError.setAttribute("role", "alert");
formError.tabIndex = -1;
form.append(formError);

const storageMessage = document.createElement("p");
//storageMessage.= ();

let state: AppState = {
  books: loadBooks() ?? initialBooks,
  search: ""
};

app.append(title, searchInput, form, counter, storageMessage, ul);

//---------- FUNCION RENDER ----------

function render(): void {
  //calcular lo que se ve

  //aqui van las cosas para filtrar
  const visible = state.books.filter(
    b => b.title.toLowerCase().includes(state.search) || b.author.toLowerCase().includes(state.search)
  );
  //aqui creamos un <li> por libro
  const items = visible.map(book => createBookItem(book, toggleFav, deleteBook));
  //siempre hay que reemplazar todo el ul utilizando replaceChildren
  ul.replaceChildren(...items);


  counter.textContent = `Mostrando ${visible.length} de ${state.books.length} · Favoritos: ${visible.filter(item => (item.favorite)).length}`;



}
//---------- DECLARACION VARIABLES ----------

function deleteBook(id: number): void {
  state = {
    ...state,
    books: state.books.filter(b => b.id !== id)
  };
  persistentBook();
  render();
}
function toggleFav(id: number): void {
  state = {
    ...state,
    books: state.books.map((b) => (b.id === id ? { ...b, favorite: !b.favorite } : b))
  };
  persistentBook();
  render();
}

function persistentBook(): void {
  storageMessage.textContent = saveBooks(state.books) ? "" : "No se ha podido guardar en el local storage";
}

//---------- EVENTOS ----------

searchInput.addEventListener("input", () => {
  state = { ...state, search: searchInput.value };
  render();
});

form.addEventListener("submit", (evemt) => {
  evemt.preventDefault(); //Parar la accion por defecto del submit
  const data = new FormData(form);
  const title = String(data.get("title") ?? "").trim();
  const author = String(data.get("author") ?? "").trim();
  const year = Number(data.get("year"));

  if (title === "") {
    formError.textContent = "Escribe el titulo del libro";
    formError.focus();
    return;
  }
  if (author === "") {
    formError.textContent = "Escribe el nombre del author";
    formError.focus();
    return;
  }
  if (!Number.isInteger(year) || year < 0) {
    formError.textContent = "Escribe un año mayor a 0";
    formError.focus();
    return;
  }

  formError.textContent = "";
  form.reset();
  // guardo el nuevo libro en el state
  let lastID = 0;
  state.books.map((b) => b.id > lastID ? lastID == b.id : null);
  const tempID = lastID + 1;
  state = {
    ...state, books: [...state.books, {
      id: tempID,
      title,
      author,
      year,
      cover: DEFAULT_COVER,
      favorite: false,
    }]
  };
  render();
});

//---------- INICIO DE LA APP ----------
localStorage.setItem("books", JSON.stringify(state));
render();
//Hacer algun ejercicio de los simulacros de moodle
