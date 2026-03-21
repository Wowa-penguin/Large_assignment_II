import { useState } from "react";
import { CartItemType } from "@/types/cart";

interface AddAndSubtractProps {
  id: number;
  type: CartItemType;
  count: number;
  setCount: (newCount: number) => void;
  onQuantityChange: (
    newQuantity: number,
    id: number,
    type: CartItemType,
  ) => void;
}

const AddAndSubtract = ({
  id,
  type,
  count,
  setCount,
  onQuantityChange,
}: AddAndSubtractProps) => {
  const [isRemove, setIsRemove] = useState<boolean>(false);

  const handleQuantity = (clickType: string) => {
    if (clickType === "-" && count > 0) {
      setCount(count - 1);
      onQuantityChange(count - 1, id, type);
      if (count - 1 === 0) setIsRemove(true);
    } else if (clickType === "+") {
      setCount(count + 1);
      setIsRemove(false);
      onQuantityChange(count + 1, id, type);
    } else if (clickType === "remove") {
      onQuantityChange(-1, id, type);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <button
          onClick={() => handleQuantity("-")}
          className="w-8 h-8 flex items-center justify-center rounded-md bg-zinc-700 hover:bg-zinc-600 text-white transition active:scale-95"
        >
          -
        </button>

        <p className="text-white font-medium w-6 text-center">{count}</p>

        <button
          onClick={() => handleQuantity("+")}
          className="w-8 h-8 flex items-center justify-center rounded-md bg-blue-600 hover:bg-blue-500 text-white transition active:scale-95"
        >
          +
        </button>
      </div>

      {isRemove && (
        <button
          onClick={() => handleQuantity("remove")}
          className="px-4 py-2 rounded-md bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition active:scale-95"
        >
          Remove From Cart
        </button>
      )}
    </div>
  );
};

export default AddAndSubtract;
