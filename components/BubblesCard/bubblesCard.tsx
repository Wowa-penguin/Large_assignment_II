import Image from "next/image";
import Link from "next/link";

import { Product } from "@/types/product";

const BubblesCard = ({ id, name, price, image }: Product) => {
  return (
    <Link href={`/bubbles/${id}`}>
      <div className="grid h-50 w-full grid-rows-[90px_50px_50px] items-center rounded-[20px] border-2 border-[#575757] bg-[#6c6c6c]">
        <Image
          src={image}
          alt="product img"
          width={75}
          height={75}
          className="justify-self-center"
        />

        <div className="border-t-2 border-[#575757] pl-1.25">
          <p>Product:</p>
          <h1 className="text-[16px] font-bold">{name}</h1>
        </div>

        <div className="border-t-2 border-[#575757] pl-1.25">
          <p>Price:</p>
          <p className="text-[14px]">{price} kr</p>
        </div>
      </div>
    </Link>
  );
};

export default BubblesCard;
