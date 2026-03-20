import { Bundle } from "@/types/bundle";
import { Product } from "@/types/product";
import BundleCard from "@/components/BundleCard/bundleCard";

export default async function Bundles() {
  const bundlesData = await fetch("http://localhost:3500/api/bundles");
  const productData = await fetch("http://localhost:3500/api/bubbles");
  const bundles: Bundle[] = await bundlesData.json();
  const products: Product[] = await productData.json();

  bundles.forEach((bundle) => {
    const relevantProducts = bundle.items
      .map((item) => products.find((product) => product.id === item))
      .filter((product): product is Product => product !== undefined);
    if (relevantProducts) bundle.products = relevantProducts;
  });
  return (
    <div className="grid grid-cols-3 gap-2 ml-3 mr-3 mt-5">
      {bundles.map((bundle) => (
        <div key={bundle.id}>
          <BundleCard bundle={bundle} />
        </div>
      ))}
    </div>
  );
}
