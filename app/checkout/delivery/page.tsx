"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";

import { CheckoutContext } from "../layout";
import { DeliveryOptions } from "@/types/dilivery";

export default function DeliveryPage() {
  const context = useContext(CheckoutContext);
  const router = useRouter();

  if (!context) {
    return;
  }

  const { setDeliveryOption } = context;

  const handleDeliceryOption = (DeliveryType: DeliveryOptions) => {
    setDeliveryOption(DeliveryType);
    router.push("/checkout/info");
  };
  return (
    <div className="p-5 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
      <h1 className="text-xl font-semibold text-white">Select pickup option</h1>

      <div className="flex gap-3">
        <button
          onClick={() => handleDeliceryOption(DeliveryOptions.Pickup)}
          className="flex-1 py-2 rounded-md bg-zinc-700 hover:bg-zinc-600 text-white text-sm font-medium transition active:scale-95"
        >
          {DeliveryOptions.Pickup}
        </button>

        <button
          onClick={() => handleDeliceryOption(DeliveryOptions.Delivered)}
          className="flex-1 py-2 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition active:scale-95"
        >
          {DeliveryOptions.Delivered}
        </button>
      </div>
    </div>
  );
}
