import Image from "next/image";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

import { CartItem } from "@/types/cartItem";
import { Bundle } from "@/types/bundle";

interface BundleCardProps {
  bundle: Bundle;
}

const BundleCard = ({ bundle }: BundleCardProps) => {
  const addToCart = async (fromData: FormData) => {
    "use server";

    const id = String(fromData.get("id"));
    const type = "bundle";
    const name = String(fromData.get("name"));
    const price = Number(fromData.get("price"));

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
      (item) => item.id === id && item.type === type,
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

    revalidatePath(`/bundle`);
    revalidatePath("/cart");
  };

  let calculatePrice: number = 0;
  bundle.products?.forEach((product) => {
    calculatePrice += product.price;
  });

  return (
    <div
      className="
    grid grid-rows-3 gap-2.5
    p-2 rounded-[20px] border-2 border-[#575757] bg-[#6c6c6c]"
    >
      <h1 className="text-3xl m-0">{bundle.name}</h1>
      <div className="grid grid-cols-3 justify-center">
        {bundle.products?.map((product) => (
          <Image
            key={product.id}
            className="justify-self-center"
            src={product.image}
            alt="product Img"
            width={50}
            height={50}
          />
        ))}
      </div>
      <form action={addToCart}>
        <input type="hidden" name="id" value={bundle.id} />
        <input type="hidden" name="name" value={bundle.name} />
        <input type="hidden" name="price" value={calculatePrice} />

        <button
          type="submit"
          className="bg-blue-500 rounded-2xl p-2 text-white active:bg-blue-300 hover:cursor-pointer"
        >
          Add Bundle to Cart
        </button>
      </form>
    </div>
  );
};

export default BundleCard;
