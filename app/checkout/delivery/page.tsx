"use client";

import { useContext } from "react";

import { CheckoutContext } from "../layout";
import { DeliveryOptions } from "@/types/dilivery";

export default function DeliveryPage() {
  const context = useContext(CheckoutContext);

  if (!context) {
    return;
  }

  const { deliveryOption, setDeliveryOption } = context;

  const handleDeliceryOption = (DeliveryType: DeliveryOptions) => {
    setDeliveryOption(DeliveryType);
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
