"use server";

import { redirect } from "next/navigation";

import { Product } from "@/types/product";
import { Bundle } from "@/types/bundle";
import { UserFormData } from "@/types/user";
import { DeliveryOptions } from "@/types/dilivery";

type ReviewOrder = {
  deliveryOption: DeliveryOptions;
  userFormData: UserFormData | undefined;
  products: Product[];
  bundles: Bundle[];
};

export async function confirmOrder(order: ReviewOrder) {
  if (order.userFormData) {
    console.log(order);
    const res = await fetch(
      `http://localhost:3500/api/orders/${order.userFormData.telephone}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      },
    );

    if (!res.ok) {
      throw new Error("Failed to store order");
    }

    redirect("/checkout/success");
  }
}
