import type { Game } from "./game";

export interface AppState {
  games: readonly Game[];
  search: string;
}
