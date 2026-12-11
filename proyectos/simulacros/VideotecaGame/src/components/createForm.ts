export function createForm(): HTMLFormElement {
  const element = document.createElement("form");
  element.noValidate = true;

  const inputTitle = document.createElement("input");
  inputTitle.name = "title";
  inputTitle.placeholder = "Titulo";
  inputTitle.required = true;
  inputTitle.type = "text";

  const plataform = document.createElement("select");
  plataform.name = "plataform";
  plataform.required = true;
  plataform.add(new Option("PC", "pc"));
  plataform.add(new Option("PlayStation", "playstation"));
  plataform.add(new Option("Switch", "switch"));

  const addButon = document.createElement("button");
  addButon.type = "submit";
  addButon.textContent = "Añadir";

  element.append(inputTitle, plataform, addButon);
  return element;
}
