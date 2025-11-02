import Navbar from "./navbar";
import Footer from "./footer";
import { Link } from "react-router-dom";
import ProductCard from "./productCard";

function ProductList({ products, category }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {products.map((item, index) => (
        <ProductCard key={index} product={item} category={category} />
      ))}
    </div>
  );
}

export default ProductList;

