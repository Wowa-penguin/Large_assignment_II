"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";

import Error from "@/app/error";
import { CheckoutContext } from "../layout";
import { DeliveryOptions } from "@/types/dilivery";

import BubbleReviewCard from "@/components/ReviewCard/bubblesReviewCard";
import BundleReviewCard from "@/components/ReviewCard/bundleReviewCard";
import { confirmOrder } from "../actions";

export default function ReviewPage() {
  const context = useContext(CheckoutContext);
  const router = useRouter();

  if (!context) {
    return null;
  }

  const { userFormData, deliveryOption, products, bundles } = context;

  const order = {
    deliveryOption: deliveryOption,
    userFormData: userFormData,
    products: products ?? [],
    bundles: bundles ?? [],
  };

  const confirmOrderAction = confirmOrder.bind(null, order);

  return (
    <div className="grid grid-cols-2 gap-5 mt-5 mr-5 ml-5">
      {deliveryOption === DeliveryOptions.Delivered && userFormData ? (
        <div className="p-5 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
          <p className="text-3xl font-semibold text-white">
            {userFormData.name}
          </p>
          <p className="text-3xl font-semibold text-white">
            {userFormData.address}
          </p>
          <p className="text-3xl font-semibold text-white">
            {userFormData.city}
          </p>
          <p className="text-3xl font-semibold text-white">
            {userFormData.telephone}
          </p>
          <p className="text-3xl font-semibold text-white">
            {userFormData.postal}
          </p>

          <form action={confirmOrderAction}>
            <button type="submit">confirm</button>
          </form>
        </div>
      ) : deliveryOption === DeliveryOptions.Pickup && userFormData ? (
        <div className="p-5 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
          <p className="text-3xl font-semibold text-white">
            {userFormData.name}
          </p>
          <p className="text-3xl font-semibold text-white">
            {userFormData.telephone}
          </p>

          <form action={confirmOrderAction}>
            <button type="submit">confirm</button>
          </form>
        </div>
      ) : (
        <Error
          error={{
            name: "Error",
            message: "Invalid delivery option",
            digest: "",
          }}
          reset={() => {
            router.push("/checkout/info");
          }}
        />
      )}

      <div className="grid grid-rows-2 gap-3.5">
        <div className="row-start-1 grid gap-1">
          {products?.map((product) => (
            <BubbleReviewCard
              key={product.id}
              id={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              image={product.image}
              quantity={product.quantity}
            />
          ))}
        </div>

        <div className="row-start-2">
          {bundles?.map((bundle) => (
            <BundleReviewCard
              key={bundle.id}
              id={bundle.id}
              name={bundle.name}
              products={bundle.products}
              quantity={bundle.quantity}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
