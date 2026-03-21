"use client";

import { useState, useEffect } from "react";

import BubblesEndpoint from "@/api/bubblesEndpoint";
import BundlesEndpoint from "@/api/bundlesEndpoint";
import {
  getLoocalStore,
  updateLocalStore,
  removeItemFromLocalStore,
} from "@/utils/localStoreData";
import { Product } from "@/types/product";
import { Bundle } from "@/types/bundle";
import Loading from "@/components/Loading/loading";
import BubbleCartCard from "@/components/CartCards/bubblesCartCard";
import BundleCartCard from "@/components/CartCards/bundleCartCard";

export default function CartPage() {
  const [products, setProducts] = useState<Product[]>();
  const [bundles, setBundles] = useState<Bundle[]>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const getLocalData = getLoocalStore();

        if (getLocalData?.length) {
          const bundlePromises = getLocalData
            .filter((localItem) => localItem.type === "Bundle")
            .map(async (localItem) => {
              const bundle = await BundlesEndpoint(localItem.id);
              const products = await Promise.all(
                bundle.items.map(async (productId: number) => {
                  return await BubblesEndpoint(productId.toString());
                }),
              );
              return {
                ...bundle,
                products,
                quantity: localItem.quantity,
              };
            });

          const bundleData = await Promise.all(bundlePromises);
          setBundles(bundleData);

          const productPromises = getLocalData
            .filter((item) => item.type === "Bubble")
            .map(async (item) => {
              const product = await BubblesEndpoint(item.id);
              return {
                ...product,
                quantity: item.quantity,
              };
            });

          const productData = await Promise.all(productPromises);
          setProducts(productData);
        }
      } catch (err) {
        console.error("Failed to load album:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const setNewQuantity = (newQuantity: number, id: number, type: string) => {
    const getLocalData = getLoocalStore();
    getLocalData
      ?.filter((data) => data.type === type && Number(data.id) === id)
      .map((item) => {
        if (newQuantity > 0)
          updateLocalStore({ ...item, quantity: newQuantity });
        else if (newQuantity === -1) {
          removeItemFromLocalStore(item);
          if (type === "Bubble") {
            setProducts(products?.filter((products) => products.id !== id));
          } else if (type === "Bundle") {
            setBundles(bundles?.filter((bundle) => bundle.id !== id));
          }
        }
      });
  };

  return (
    <div className="p-4">
      <h1 className="text-5xl mb-5">Cart</h1>
      {loading ? (
        <Loading />
      ) : (
        <div className="grid grid-rows-2 gap-3.5">
          <div className="row-start-1 grid gap-1">
            {products?.map((product) => (
              <BubbleCartCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                image={product.image}
                quantity={product.quantity}
                onQuantityChange={setNewQuantity}
              />
            ))}
          </div>
          <div className="row-start-2">
            {bundles?.map((bundle) => (
              <BundleCartCard
                key={bundle.id}
                id={bundle.id}
                name={bundle.name}
                products={bundle.products}
                quantity={bundle.quantity}
                onQuantityChange={setNewQuantity}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
