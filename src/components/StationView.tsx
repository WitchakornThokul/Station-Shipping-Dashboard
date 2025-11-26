import type { Production, Product } from "../types";
import ProductCard from "./ProductCard";

export default function StationView({ productions, allProducts }: { productions: Production[]; allProducts: Product[] }) {
  return (
    <div className="grid gap-3">
      {productions.length === 0 && (
        <div className="text-gray-500 p-6 bg-white rounded shadow">No items match filters</div>
      )}
      {productions.map(p => {
        const product = allProducts.find(x => x.id === p.product_id);
        return (
          <ProductCard key={p.ID} prod={p} product={product} />
        );
      })}
    </div>
  );
}
