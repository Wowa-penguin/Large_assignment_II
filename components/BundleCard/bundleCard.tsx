import Image from "next/image";

import { Bundle } from "@/types/bundle";
import LocalStorageAddButton from "../LocalStorageAddButton/localStorageAddButton";

interface BundleCardProps {
  bundle: Bundle;
}

const BundleCard = ({ bundle }: BundleCardProps) => {
  return (
    <div
      className="
      grid grid-rows-3 gap-2.5
      p-2 rounded-[20px] border-2 border-[#575757] bg-[#6c6c6c]"
    >
      <h1 className="text-3xl m-0">{bundle.name}</h1>
      <div className="grid grid-cols-3 justify-center">
        {bundle.products?.map((product) => (
          <Image
            key={product.id}
            className="justify-self-center"
            src={product.image}
            alt="product Img"
            width={50}
            height={50}
          />
        ))}
      </div>
      <LocalStorageAddButton id={bundle.id} type={"Bundle"} />
    </div>
  );
};

export default BundleCard;
