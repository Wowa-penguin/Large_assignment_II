"use client";

import { Product } from "@/types/product";
import BubblesCard from "../BubblesCard/bubblesCard";
import "./bubbles.css";

interface BubblesProps {
  products: Product[];
}

const Bubbles = ({ products }: BubblesProps) => {
  return (
    <div className="products-grid-main">
      {products.map((product) => (
        <BubblesCard
          key={product.id}
          id={product.id}
          name={product.name}
          description={product.description}
          price={product.price}
          image={product.image}
        />
      ))}
    </div>
  );
};

export default Bubbles;
