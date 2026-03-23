"use client";

import { useContext } from "react";

import { CheckoutContext } from "../layout";
import { DeliveryOptions } from "@/types/dilivery";

import BubbleReviewCard from "@/components/ReviewCard/bubblesReviewCard";
import BundleReviewCard from "@/components/ReviewCard/bundleReviewCard";

export default function ReviewPage() {
  const context = useContext(CheckoutContext);

  if (!context) {
    return;
  }

  const { userFormData, deliveryOption, products, bundles } = context;

  const handleReviewComfirm = () => {
    //
  };

  console.log(products);
  return (
    <div>
      {deliveryOption === DeliveryOptions.Delivered && userFormData ? (
        <div>
          <p>{userFormData.name}</p>
          <p>{userFormData.address}</p>
          <p>{userFormData.city}</p>
          <p>{userFormData.telephone}</p>
          <p>{userFormData.postal}</p>
          <button onClick={handleReviewComfirm}>confirm</button>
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
      ) : DeliveryOptions.Pickup && userFormData ? (
        <div>
          <p>{userFormData.name}</p>
          <p>{userFormData.telephone}</p>
          <button onClick={handleReviewComfirm}>confirm</button>
        </div>
      ) : (
        <div>Error</div>
      )}
    </div>
  );
}
