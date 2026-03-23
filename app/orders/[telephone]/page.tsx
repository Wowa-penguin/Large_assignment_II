import Link from "next/link";

import { DeliveryOptions } from "@/types/dilivery";
import { UserFormData } from "@/types/user";
import { Product } from "@/types/product";
import { Bundle } from "@/types/bundle";

import BubbleReviewCard from "@/components/ReviewCard/bubblesReviewCard";
import BundleReviewCard from "@/components/ReviewCard/bundleReviewCard";

interface Order {
  deliveryOption: DeliveryOptions;
  userFormData: UserFormData | undefined;
  products: Product[];
  bundles: Bundle[];
}

type Orders = [Order];

interface OrderDetailsPageProps {
  params: Promise<{
    telephone: string;
  }>;
}

// Ég notað ai til að gera all útlitið þar sem ég var að renna út úr tíma en það gerði bara útlitið út frá því sem ég var búin að gera

export default async function OrderDetailsPage({
  params,
}: OrderDetailsPageProps) {
  const { telephone } = await params;

  const response = await fetch(
    `http://localhost:3500/api/orders/${telephone}`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) return;

  const orders: Orders = await response.json();

  return (
    <div className="min-h-screen px-6 py-10 flex justify-center">
      <div className="w-full max-w-5xl flex flex-col gap-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-4xl font-semibold text-white">Past Orders</h1>
            <p className="text-zinc-400">
              Showing orders for telephone number: {telephone}
            </p>
          </div>

          <Link
            href="/orders"
            className="px-4 py-2 rounded-md bg-zinc-800 border border-zinc-700 text-white hover:bg-zinc-700 transition"
          >
            Back
          </Link>
        </div>

        <div className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-4">
          <div className="border-b border-zinc-700 pb-4">
            <p className="text-2xl font-semibold text-white">
              Customer Details
            </p>
            <p className="text-sm text-zinc-400 mt-1">
              Information associated with this order history.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                User
              </p>
              <p className="text-white font-medium">
                {orders[0].userFormData?.name}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Telephone
              </p>
              <p className="text-white font-medium">{telephone}</p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-500">
                Delivery Option
              </p>
              <p className="text-white font-medium">
                {orders[0].deliveryOption}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {orders.map((order, index) => (
            <div
              key={`${order.userFormData?.telephone}-${index}`}
              className="p-6 rounded-2xl bg-zinc-800 border border-zinc-700 shadow-md flex flex-col gap-6"
            >
              <div className="border-b border-zinc-700 pb-4">
                <p className="text-2xl font-semibold text-white">
                  Order {index + 1}
                </p>
                <p className="text-sm text-zinc-400 mt-1">
                  {order.deliveryOption} order details
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <p className="text-lg font-semibold text-white">Products</p>
                <div className="grid gap-3">
                  {order.products.map((product) => (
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
              </div>

              {order.bundles?.length > 0 && (
                <div className="flex flex-col gap-3">
                  <p className="text-lg font-semibold text-white">Bundles</p>
                  <div className="grid gap-3">
                    {order.bundles.map((bundle) => (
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
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
