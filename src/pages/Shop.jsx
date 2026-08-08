import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import plants from "../data/plants";


function Shop() {
  const [searchParams] = useSearchParams();

const category = searchParams.get("category");
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">
        Our Plants
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {plants.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export default Shop;