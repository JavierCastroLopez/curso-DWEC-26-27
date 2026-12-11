import type { Game } from "../types/game";

export function createGameItem(
  game: Game,
  onTogglePlayed: (id: number) => void,
  onDeleteGame: (id: number) => void
): HTMLLIElement {
  const element = document.createElement("li");

  const title = document.createElement("strong");
  title.textContent = game.title;

  const plat = document.createElement("span");
  plat.textContent = " " + game.plataform + " ";

  const playedButton = document.createElement("button");
  playedButton.textContent = game.played ? "★ Jugado" : "☆ Pendiente";
  playedButton.addEventListener("click", () => onTogglePlayed(game.id));

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Borrar";
  deleteButton.addEventListener("click", () => onDeleteGame(game.id));

  element.append(title, plat, playedButton, deleteButton);
  return element;
}
