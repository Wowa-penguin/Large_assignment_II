import { Product } from "@/types/product";

import Bubbles from "@/components/Bubbles/bubbles";

export default async function Home() {
  const data = await fetch("http://localhost:3500/api/bubbles");
  const products: Product[] = await data.json();

  return (
    <div>
      <Bubbles products={products} />
    </div>
  );
}
