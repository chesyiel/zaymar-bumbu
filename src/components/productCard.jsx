import { Link } from "react-router-dom";

export default function ProductCard({ product, category }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 text-center hover:scale-105 transition duration-300">
      <Link to={`/${category}/${product.slug}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-lg mb-3 border border-yellow-400"
        />
        <h2 className="font-bold text-lg text-red-600">{product.name}</h2>
        <p className="text-yellow-600 font-semibold">{product.price}</p>
      </Link>
    </div>
  );
}
