import { Product } from "@/types/product";

import BubblesCard from "@/components/BubblesCard/bubblesCard";

export default async function BubblesPage() {
  const data = await fetch("http://localhost:3500/api/bubbles");
  const products: Product[] = await data.json();

  return (
    <div className="grid grid-cols-[repeat(3,250px)] justify-self-center gap-6.25 mt-5">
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
}
