import Image from "next/image";

import { Product } from "@/types/product";
import LocalStorageAddButton from "@/components/LocalStorageAddButton/localStorageAddButton";

export default async function BubblesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const res = await fetch(`http://localhost:3500/api/bubbles/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  const product: Product = await res.json();

  return (
    <div>
      <Image src={product.image} alt={product.name} width={150} height={150} />
      <h1 className="text-5xl font-bold">{product.name}</h1>
      <p className="text-3xl">{product.description}</p>
      <p className="text-3xl">{product.price} kr</p>

      <LocalStorageAddButton id={product.id} type={"Bubble"} />
    </div>
  );
}
