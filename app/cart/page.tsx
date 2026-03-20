"use client";

import { useState, useEffect } from "react";

import BubblesEndpoint from "@/api/bubblesEndpoint";
import BundlesEndpoint from "@/api/bundlesEndpoint";
import { getLoocalStore } from "@/utils/localStoreData";
import { Product } from "@/types/product";
import { Bundle } from "@/types/bundle";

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
            .filter((item) => item.type === "Bundle")
            .map(async (item) => {
              const bundle = await BundlesEndpoint(item.id);
              return {
                ...bundle,
                quantity: item.quantity,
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

  return (
    <div>
      {loading ? (
        <h1>Loading</h1>
      ) : (
        <>
          {products?.map((product) => (
            <p key={product.id}>
              {product.name}
              {product.quantity}
            </p>
          ))}
          {bundles?.map((bundle) => (
            <p key={bundle.id}>
              {bundle.name}
              {bundle.quantity}
            </p>
          ))}
        </>
      )}
    </div>
  );
}
