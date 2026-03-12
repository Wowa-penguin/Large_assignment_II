import Image from "next/image";

import { Product } from "@/types/product";
import "./bubblesDetail.css";

interface BubblesDetailProps {
  product: Product;
}

const BubblesDetail = ({ product }: BubblesDetailProps) => {
  return (
    <div>
      <h1>hello</h1>
    </div>
  );
};

export default BubblesDetail;
