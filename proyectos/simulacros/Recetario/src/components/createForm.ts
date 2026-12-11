export function createForm(): HTMLFormElement {
  const element = document.createElement("form");
  element.noValidate = true;

  const inputName = document.createElement("input");
  inputName.name = "name";
  inputName.placeholder = "Nombre";
  inputName.required = true;
  inputName.type = "text";

  const inputTime = document.createElement("input");
  inputTime.name = "minutes";
  inputTime.placeholder = "minutos";
  inputTime.required = true;
  inputTime.type = "number";

  const inputVegetarian = document.createElement("input");
  inputVegetarian.name = "vegetarian";
  inputVegetarian.type = "checkbox";
  inputVegetarian.id = "vegetarian";

  const labelVegetarian = document.createElement("label");
  labelVegetarian.htmlFor = "vegetarian";
  labelVegetarian.textContent = "Vegetariana";

  const addButton = document.createElement("button");
  addButton.type = "submit";
  addButton.textContent = "Añadir";

  element.append(inputName, inputTime, inputVegetarian, labelVegetarian, addButton);
  return element;
}
