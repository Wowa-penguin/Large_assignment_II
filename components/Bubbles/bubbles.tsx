"use client";

import { Product } from "@/types/product";
import "./bubbles.css";

interface BubblesProps {
  products: Product[];
}

const Bubbles = ({ products }: BubblesProps) => {
  return (
    <div>
      {products.map((product) => (
        <p key={product.id}>{product.name}</p>
      ))}
    </div>
  );
};

export default Bubbles;
