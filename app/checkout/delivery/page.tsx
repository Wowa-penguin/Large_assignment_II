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
    <div>
      <h1>Select pickup option</h1>
      <button onClick={() => handleDeliceryOption(DeliveryOptions.Pickup)}>
        {DeliveryOptions.Pickup}
      </button>
      <button onClick={() => handleDeliceryOption(DeliveryOptions.Delivered)}>
        {DeliveryOptions.Delivered}
      </button>
    </div>
  );
}
