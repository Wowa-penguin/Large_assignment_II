import Image from "next/image";
// import { revalidatePath } from "next/cache";
// import { cookies } from "next/headers";

import { Product } from "@/types/product";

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

  const addToCart = async () => {
    "use server";

    const id = Number(slug);
    const type = "bubbles";
    // todo: add cart id
    fetch("http://localhost:3500/api/cart/1", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: id, type: type }),
    }).then((response) => console.log(response.json()));
  };

  return (
    <div>
      <Image src={product.image} alt={product.name} width={150} height={150} />
      <h1 className="text-5xl font-bold">{product.name}</h1>
      <p className="text-3xl">{product.description}</p>
      <p className="text-3xl">{product.price} kr</p>

      <form action={addToCart}>
        <button
          type="submit"
          className="bg-blue-500 rounded-2xl p-2 text-white active:bg-blue-300 hover:cursor-pointer"
        >
          Add to cart
        </button>
      </form>
    </div>
  );
}
