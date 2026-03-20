import Image from "next/image";

import { Bundle } from "@/types/bundle";
import LocalStorageAddButton from "../LocalStorageAddButton/localStorageAddButton";

interface BundleCardProps {
  bundle: Bundle;
}

const BundleCard = ({ bundle }: BundleCardProps) => {
  return (
    <article className="overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-800 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="p-4">
        <h2 className="text-xl font-semibold text-white">{bundle.name}</h2>
      </div>

      <div className="border-y border-zinc-700 bg-zinc-900 px-4 py-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          {bundle.products?.map((product) => (
            <div
              key={product.id}
              className="flex h-14 w-14 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-800 p-2"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="p-4">
        <LocalStorageAddButton id={bundle.id} type="Bundle" />
      </div>
    </article>
  );
};

export default BundleCard;
