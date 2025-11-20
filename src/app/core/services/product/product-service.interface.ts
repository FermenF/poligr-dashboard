export interface Product {
  id: number;
  name: string;
  stock: number;
  price: number;
  taxes_percentage: number;
}

export type GetAllProductsResponse = Product[];