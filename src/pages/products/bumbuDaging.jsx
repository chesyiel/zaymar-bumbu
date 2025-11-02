import ProductCard from "../../components/productCard";
import { productsData } from "../../data/productsData";

export default function BumbuDaging() {
  const products = productsData.bumbuDaging;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-10">
          Aneka Bumbu Daging
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((item, index) => (
            <ProductCard key={index} product={item} category="bumbu-daging" />
          ))}
        </div>
      </div>
    </section>
  );
}
