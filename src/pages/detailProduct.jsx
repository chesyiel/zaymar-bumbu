import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { useParams } from "react-router-dom";

export default function DetailProduct() {
  const { id } = useParams();

  const product = {
    id,
    name: "Moisturizer Glow",
    desc: "Pelembab wajah dengan kandungan alami untuk kulit glowing.",
    img: "/images/product.jpg",
    shopee: "https://shopee.co.id/",
    tokopedia: "https://tokopedia.com/",
    whatsapp: "https://wa.me/6281234567890?text=Halo%20saya%20mau%20pesan%20produk%20ini",
  };

  return (
    <>
      <Navbar />
      <div className="p-10 max-w-lg mx-auto bg-white shadow-lg rounded-xl">
        <img src={product.img} alt={product.name} className="w-full h-60 object-cover rounded-lg mb-4" />
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-600 mb-4">{product.desc}</p>
        <div className="flex gap-3">
          <a href={product.shopee} target="_blank" className="bg-orange-500 text-white px-4 py-2 rounded-lg">Shopee</a>
          <a href={product.tokopedia} target="_blank" className="bg-green-600 text-white px-4 py-2 rounded-lg">Tokopedia</a>
          <a href={product.whatsapp} target="_blank" className="bg-green-500 text-white px-4 py-2 rounded-lg">WhatsApp</a>
        </div>
      </div>
      <Footer />
    </>
  );
}

