export type SearchItem = {
  readonly id: string | number;
  readonly name: string;
  readonly kind: "product" | "student";
  readonly detail: string;
};
