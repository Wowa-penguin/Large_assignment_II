import { useState } from "react";

interface AddAndSubtractProps {
  quantity: number;
  id: number;
  type: string;
  onQuantityChange: (newQuantity: number, id: number, type: string) => void;
}

const AddAndSubtract = ({
  quantity,
  id,
  type,
  onQuantityChange,
}: AddAndSubtractProps) => {
  const [count, setCount] = useState<number>(quantity);

  const handleQuantity = (clickType: string) => {
    if (clickType === "-" && count > 0) {
      setCount(count - 1);
      onQuantityChange(count - 1, id, type);
    } else if (clickType === "+") {
      setCount(count + 1);
      onQuantityChange(count + 1, id, type);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => handleQuantity("-")}
        className="w-8 h-8 flex items-center justify-center rounded-md bg-zinc-700 hover:bg-zinc-600 text-white transition active:scale-95"
      >
        -
      </button>

      <span className="text-white font-medium w-6 text-center">{count}</span>

      <button
        onClick={() => handleQuantity("+")}
        className="w-8 h-8 flex items-center justify-center rounded-md bg-blue-600 hover:bg-blue-500 text-white transition active:scale-95"
      >
        +
      </button>
    </div>
  );
};

export default AddAndSubtract;
