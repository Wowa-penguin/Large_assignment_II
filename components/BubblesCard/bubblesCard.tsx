import Image from "next/image";
import Link from "next/link";

import { Product } from "@/types/product";

const BubblesCard = ({ id, name, price, image }: Product) => {
  return (
    <Link href={`/bubbles/${id}`} className="group block">
      <article className="overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-800 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
        <div className="flex h-32 items-center justify-center bg-zinc-900 p-4">
          <Image
            src={image}
            alt={name}
            width={90}
            height={90}
            className="h-22.5 w-22.5 object-contain transition duration-200 group-hover:scale-105"
          />
        </div>

        <div className="space-y-3 p-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-zinc-400">
              Product
            </p>
            <h2 className="line-clamp-2 text-base font-semibold text-white">
              {name}
            </h2>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-400">
                Price
              </p>
              <p className="text-lg font-bold text-white">{price} kr</p>
            </div>

            <span className="rounded-md bg-blue-600 px-3 py-1 text-sm font-medium text-white transition group-hover:bg-blue-500">
              View
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default BubblesCard;
