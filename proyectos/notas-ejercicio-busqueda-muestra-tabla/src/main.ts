import { createSearchBar } from "./components/searchComponent";
import { createListContainer, renderList } from "./components/listComponent";
import { createTable, renderTable } from "./components/tableComponent";
import { filterItems } from "./services/search";
import "./style.css";

const app = document.getElementById("mainDiv");
if (!(app instanceof HTMLDivElement)) {
  throw new Error("Falta el div con id mainDiv");
}

const { input, button } = createSearchBar();
const list = createListContainer();
const table = createTable();

const resultsWrapper = document.createElement("div");
resultsWrapper.classList.add("results-wrapper");
resultsWrapper.append(list);

app.append(input, button, resultsWrapper);

let showTable = false;

function render(query: string): void {
  const items = filterItems(query);
  if (showTable) {
    resultsWrapper.replaceChildren(table);
    renderTable(table, items);
  } else {
    resultsWrapper.replaceChildren(list);
    renderList(list, items);
  }
}

function onSearch(): void {
  render(input.value);
}

button.addEventListener("click", onSearch);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    onSearch();
  }
});

input.addEventListener("input", () => {
  render(input.value);
});

const toggleBtn = document.createElement("button");
toggleBtn.textContent = "Ver tabla";
toggleBtn.addEventListener("click", () => {
  showTable = !showTable;
  toggleBtn.textContent = showTable ? "Ver lista" : "Ver tabla";
  render(input.value);
});

app.append(toggleBtn);

render("");
