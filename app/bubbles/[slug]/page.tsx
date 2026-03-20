import Image from "next/image";

import { Product } from "@/types/product";
import LocalStorageAddButton from "@/components/LocalStorageAddButton/localStorageAddButton";

export default async function BubblesDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const res = await fetch(`http://localhost:3500/api/bubbles/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  const product: Product = await res.json();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="grid gap-10 md:grid-cols-2 items-start">
        {/* Image section */}
        <div className="flex items-center justify-center rounded-2xl border border-zinc-700 bg-zinc-900 p-6">
          <Image
            src={product.image}
            alt={product.name}
            width={250}
            height={250}
            className="object-contain"
          />
        </div>

        {/* Info section */}
        <div className="flex flex-col gap-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            {product.name}
          </h1>

          <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <p className="text-2xl md:text-3xl font-semibold text-white">
              {product.price} kr
            </p>
          </div>

          <div className="pt-4">
            <LocalStorageAddButton id={product.id} type="Bubble" />
          </div>
        </div>
      </div>
    </div>
  );
}
