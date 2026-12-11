import type { Recipe } from "../types/recipe";

export function createRecipeLI(
  recipe: Recipe,
  onDeleteRecipe: (id: number) => void
): HTMLLIElement {
  const element = document.createElement("li");

  const text = document.createElement("span");
  text.textContent = recipe.vegetarian
    ? `${recipe.name} · ${recipe.minutes} min [V]`
    : `${recipe.name} · ${recipe.minutes} min`;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Borrar";
  deleteButton.addEventListener("click", () => onDeleteRecipe(recipe.id));

  element.append(text, deleteButton);
  return element;
}
