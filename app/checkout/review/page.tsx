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
        <div className="h-fit p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-5">
          <div className="border-b border-zinc-700 pb-4">
            <p className="text-2xl font-semibold text-white">
              Delivery Details
            </p>
            <p className="text-sm text-zinc-400 mt-1">
              Please review your information before confirming.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Name
              </p>
              <p className="text-lg text-white font-medium">
                {userFormData.name}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Address
              </p>
              <p className="text-lg text-white font-medium">
                {userFormData.address}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                City
              </p>
              <p className="text-lg text-white font-medium">
                {userFormData.city}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Telephone
              </p>
              <p className="text-lg text-white font-medium">
                {userFormData.telephone}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Postal
              </p>
              <p className="text-lg text-white font-medium">
                {userFormData.postal}
              </p>
            </div>
          </div>

          <form action={confirmOrderAction} className="pt-2">
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition active:scale-95 shadow"
            >
              Confirm Order
            </button>
          </form>
        </div>
      ) : deliveryOption === DeliveryOptions.Pickup && userFormData ? (
        <div className="h-fit p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-5">
          <div className="border-b border-zinc-700 pb-4">
            <p className="text-2xl font-semibold text-white">Pickup Details</p>
            <p className="text-sm text-zinc-400 mt-1">
              Please review your information before confirming.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Name
              </p>
              <p className="text-lg text-white font-medium">
                {userFormData.name}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Telephone
              </p>
              <p className="text-lg text-white font-medium">
                {userFormData.telephone}
              </p>
            </div>
          </div>

          <form action={confirmOrderAction} className="pt-2">
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition active:scale-95 shadow"
            >
              Confirm Order
            </button>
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
