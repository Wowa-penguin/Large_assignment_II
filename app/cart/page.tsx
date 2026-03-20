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
        if (getLocalData) {
          const bundlePromises = getLocalData
            .filter((data) => data.type === "Bundle")
            .map((data) => BundlesEndpoint(data.id));
          const bundleData = await Promise.all(bundlePromises);
          setBundles(bundleData);

          const productsPromise = getLocalData
            .filter((data) => data.type === "Bubble")
            .map((data) => BubblesEndpoint(data.id));
          const productData = await Promise.all(productsPromise);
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
            <p key={product.id}>{product.name}</p>
          ))}
          {bundles?.map((bundle) => (
            <p key={bundle.id}>{bundle.name}</p>
          ))}
        </>
      )}
    </div>
  );
}
