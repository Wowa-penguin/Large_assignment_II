import { Product } from "./product";

export interface Bundle {
  id: number;
  name: string;
  items: number[];
  products?: Product[];
  quantity: number;
}
