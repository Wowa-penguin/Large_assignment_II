import BubblesDetail from "@/components/BubblesDetail/bubblesDetail";
import { Product } from "@/types/product";

const BubblesDetailPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const data = await fetch(`http://localhost:3500/api/bubbles/${slug}`);
  const product: Product = await data.json();

  return (
    <div>
      <BubblesDetail product={product} />
    </div>
  );
};

export default BubblesDetailPage;
