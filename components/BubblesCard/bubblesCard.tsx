import Image from "next/image";

import { Product } from "@/types/product";
import "./bubblesCard.css";

const BubblesCard = ({ id, name, price, image }: Product) => {
  return (
    <div className="card-body-main">
      <Image src={image} alt={"product img"} width={75} height={75} />
      <h1>{name}</h1>
      <p>{price}</p>
    </div>
  );
};

export default BubblesCard;
