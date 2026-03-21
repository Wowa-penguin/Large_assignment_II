import Image from "next/image";
import { useState } from "react";

import AddAndSubtract from "./addAndSubtract";
import { CartItemType } from "@/types/cart";

interface BubbleCartCardProps {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  quantity?: number;
  onQuantityChange: (
    newQuantity: number,
    id: number,
    type: CartItemType,
  ) => void;
}

const BubbleCartCard = ({
  id,
  name,
  description,
  price,
  image,
  quantity,
  onQuantityChange,
}: BubbleCartCardProps) => {
  if (!quantity || quantity < 0) quantity = 1;
  const [count, setCount] = useState<number>(quantity);

  return (
    <div className="flex items-center justify-between w-full max-w-xl p-4 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-sm">
      <div className="flex items-center gap-4">
        <Image
          src={image}
          alt={name}
          width={60}
          height={60}
          className="rounded-lg object-cover"
        />

        <div className="flex flex-col">
          <h2 className="text-lg font-semibold text-white">{name}</h2>
          <p className="text-sm text-zinc-400 truncate max-w-50">
            {description}
          </p>
        </div>
      </div>

      <p className="text-white font-medium">{price * count} kr</p>

      <AddAndSubtract
        id={id}
        type={CartItemType.Bubble}
        count={count}
        setCount={setCount}
        onQuantityChange={onQuantityChange}
      />
    </div>
  );
};

export default BubbleCartCard;
