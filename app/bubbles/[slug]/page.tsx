import Image from "next/image";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

import { Product } from "@/types/product";
import { CartItem } from "@/types/cartItem";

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

  const addToCart = async (formData: FormData) => {
    "use server";

    const id = slug;
    const type = "product";
    const name = String(formData.get("name"));
    const price = Number(formData.get("price"));

    const cookieStore = await cookies();
    const existingCart = cookieStore.get("cart")?.value;

    let cart: CartItem[] = [];

    if (existingCart) {
      try {
        cart = JSON.parse(existingCart);
      } catch {
        cart = [];
      }
    }

    const existingItem = cart.find(
      (item) => item.id === slug && item.type === type,
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id,
        type,
        name,
        price,
        quantity: 1,
      });
    }

    cookieStore.set("cart", JSON.stringify(cart), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    revalidatePath(`/bubbles/${slug}`);
    revalidatePath("/cart");
  };

  return (
    <div>
      <Image src={product.image} alt={product.name} width={150} height={150} />
      <h1 className="text-5xl font-bold">{product.name}</h1>
      <p className="text-3xl">{product.description}</p>
      <p className="text-3xl">{product.price} kr</p>

      <form action={addToCart}>
        <input type="hidden" name="name" value={product.name} />
        <input type="hidden" name="price" value={product.price} />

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
