import type { Recipe } from "./recipe";

export interface AppState {
  recipes: readonly Recipe[];
  vegetarianOnly: boolean;
}
