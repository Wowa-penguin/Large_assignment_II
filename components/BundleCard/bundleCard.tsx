import Image from "next/image";

// import { revalidatePath } from "next/cache";
// import { cookies } from "next/headers";

import { Bundle } from "@/types/bundle";

interface BundleCardProps {
  bundle: Bundle;
}

const BundleCard = ({ bundle }: BundleCardProps) => {
  const addToCart = async (fromData: FormData) => {
    "use server";

    const id = Number(fromData.get("id"));
    const type = "bundles";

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
