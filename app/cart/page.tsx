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
  const [loading, setLoading] = useState<boolean>(true);
  const [total, setTotal] = useState<number>(0);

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

  useEffect(() => {
    let cost = 0;

    products?.forEach((product) => {
      cost += product.price * (product.quantity ?? 1);
    });

    bundles?.forEach((bundle) => {
      const singleBundlePrice =
        bundle.products?.reduce((sum, product) => sum + product.price, 0) ?? 0;

      cost += singleBundlePrice * (bundle.quantity ?? 1);
    });

    setTotal(cost);
  }, [products, bundles]);

  const setNewQuantity = (newQuantity: number, id: number, type: string) => {
    const getLocalData = getLoocalStore();
    getLocalData
      ?.filter((data) => data.type === type && Number(data.id) === id)
      .map((item) => {
        if (newQuantity > 0) {
          updateLocalStore({ ...item, quantity: newQuantity });
          if (type === "Bubble") {
            setProducts((prevProducts) =>
              prevProducts?.map((product) =>
                product.id === id
                  ? { ...product, quantity: newQuantity }
                  : product,
              ),
            );
          } else if (type === "Bundle") {
            setBundles((prevBundles) =>
              prevBundles?.map((bundle) =>
                bundle.id === id
                  ? { ...bundle, quantity: newQuantity }
                  : bundle,
              ),
            );
          }
        } else if (newQuantity === -1) {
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
        <div className="grid grid-cols-2">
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
          <div className="p-5 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
            <p className="text-3xl font-semibold text-white">Checkout</p>

            <div className="flex flex-col gap-1">
              <p className="text-sm text-zinc-400 uppercase tracking-wide">
                Total
              </p>
              <p className="text-2xl font-bold text-white">{total} kr</p>
            </div>

            <button className="mt-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition active:scale-95 shadow">
              Go to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
