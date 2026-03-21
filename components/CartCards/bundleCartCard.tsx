import Image from "next/image";
import { useState } from "react";

import { Product } from "@/types/product";
import AddAndSubtract from "./addAndSubtract";
import { CartItemType } from "@/types/cart";

interface BundleCartCardProps {
  id: number;
  name: string;
  products?: Product[];
  quantity: number;
  onQuantityChange: (
    newQuantity: number,
    id: number,
    type: CartItemType,
  ) => void;
}

const BundleCartCard = ({
  id,
  name,
  products,
  quantity,
  onQuantityChange,
}: BundleCartCardProps) => {
  const [count, setCount] = useState<number>(quantity);
  const price = products?.reduce((sum, product) => sum + product.price, 0) ?? 0;

  return (
    <div className="flex items-center justify-between w-full max-w-xl p-4 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-sm mb-2">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-white">{name}</h2>
        <div className="flex -space-x-2">
          {products?.map((product) => (
            <div
              key={product.id}
              className="w-8 h-8 rounded-full overflow-hidden border border-zinc-700 bg-zinc-900"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={32}
                height={32}
                className="object-cover w-full h-full"
              />
            </div>
          ))}
        </div>
      </div>

      <p className="text-white font-medium text-sm sm:text-base">
        {price * count} kr
      </p>

      <AddAndSubtract
        id={id}
        type={CartItemType.Bundle}
        count={count}
        setCount={setCount}
        onQuantityChange={onQuantityChange}
      />
    </div>
  );
};

export default BundleCartCard;
