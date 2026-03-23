"use client";

import {
  useEffect,
  createContext,
  useState,
  Dispatch,
  SetStateAction,
} from "react";

import BubblesEndpoint from "@/api/bubblesEndpoint";
import BundlesEndpoint from "@/api/bundlesEndpoint";

import { getLocalStore } from "@/utils/localStoreData";

import { Product } from "@/types/product";
import { Bundle } from "@/types/bundle";
import { CartItemType } from "@/types/cart";
import { DeliveryOptions } from "@/types/dilivery";
import { UserFormData } from "@/types/user";

interface CheckoutContextType {
  products: Product[] | undefined;
  setProducts: Dispatch<SetStateAction<Product[] | undefined>>;
  bundles: Bundle[] | undefined;
  setBundles: Dispatch<SetStateAction<Bundle[] | undefined>>;
  loading: boolean;
  setLoading: Dispatch<SetStateAction<boolean>>;
  deliveryOption: DeliveryOptions;
  setDeliveryOption: Dispatch<SetStateAction<DeliveryOptions>>;
  userFormData: UserFormData | undefined;
  setUserFormData: Dispatch<SetStateAction<UserFormData | undefined>>;
}

export const CheckoutContext = createContext<CheckoutContextType | null>(null);

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [products, setProducts] = useState<Product[]>();
  const [bundles, setBundles] = useState<Bundle[]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOptions>(
    DeliveryOptions.NotSet,
  );
  const [userFormData, setUserFormData] = useState<UserFormData>();

  useEffect(() => {
    async function load() {
      try {
        const getLocalData = getLocalStore();

        if (getLocalData?.length) {
          const bundlePromises = getLocalData
            .filter((localItem) => localItem.type === CartItemType.Bundle)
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
            .filter((item) => item.type === CartItemType.Bubble)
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
      <CheckoutContext.Provider
        value={{
          products,
          setProducts,
          bundles,
          setBundles,
          loading,
          setLoading,
          deliveryOption,
          setDeliveryOption,
          userFormData,
          setUserFormData,
        }}
      >
        {children}
      </CheckoutContext.Provider>
    </div>
  );
}
