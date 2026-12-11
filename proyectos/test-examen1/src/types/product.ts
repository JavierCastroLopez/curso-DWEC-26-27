// tipos para mi productos

export interface Product {

  readonly id: number; // el id no cambia nunca
  name: string;
  price: number;
  favorite: boolean; //true si el usuario lo marca como favorito
}

export interface newProduct {
  name: string;
  price: number;
}
