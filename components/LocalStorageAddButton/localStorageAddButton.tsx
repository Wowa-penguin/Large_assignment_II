"use client";

import { addToLocalStore } from "@/utils/localStoreData";

interface LocalStorageAddButtonProps {
  id: number;
  type: string;
}

const LocalStorageAddButton = ({ id, type }: LocalStorageAddButtonProps) => {
  const addItem = () => {
    const sId = id?.toString();
    if (typeof sId !== "string") return; // add error handle
    const itemObject = { id: sId, type: type, quantity: 1 };
    addToLocalStore(itemObject);
  };
  return (
    <button
      className="bg-blue-500 rounded-2xl p-2 text-white active:bg-blue-300 hover:cursor-pointer"
      onClick={() => addItem()}
    >
      Add {type} to Cart
    </button>
  );
};

export default LocalStorageAddButton;
