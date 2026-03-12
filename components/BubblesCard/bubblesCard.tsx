import Image from "next/image";

import { Product } from "@/types/product";
import "./bubblesCard.css";

const BubblesCard = ({ id, name, price, image }: Product) => {
  return (
    <div className="card-body-main">
      <Image src={image} alt={"product img"} width={75} height={75} />
      <div className="product-name">
        <p>Product:</p>
        <h1>{name}</h1>
      </div>
      <div className="product-price">
        <p>Price:</p>
        <p>{price} kr</p>
      </div>
    </div>
  );
};

export default BubblesCard;
