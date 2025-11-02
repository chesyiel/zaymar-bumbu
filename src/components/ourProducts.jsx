import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "./ourProducts.css"; // 👉 tambahkan ini di bawah import CSS swiper


const products = [
  {
    category: "Aneka Bumbu Daging",
    title: "Bumbu Rendang",
    image: "/images/rendang-editt.png",
    link: "/bumbu-daging",
  },
  {
    category: "Aneka Bumbu Nasi",
    title: "Nasi Briyani",
    image: "/images/nasi-briyani-ulang.png",
    link: "/bumbu-nasi",
  },
  {
    category: "Aneka Bumbu Dapur",
    title: "Kunyit Bubuk",
    image: "/images/kunyit-bubuk-edit.png",
    link: "/bumbu-dapur",
  },
  {
    category: "Aneka Bumbu Ayam",
    title: "Ayam Masak Aceh",
    image: "/images/ayam-masak-aceh-edit.png",
    link: "/bumbu-ayam",
  },
];


export default function OurProducts() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-red-600 mb-10">
          Our Products
        </h2>

        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {products.map((product, index) => (
            <SwiperSlide key={index}>
              <div className="relative rounded-xl overflow-hidden shadow-lg group">
                {/* Gambar */}
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Layer hitam tipis */}
                <div className="absolute inset-0 bg-black/20 z-10"></div>

                {/* Text di atas layer */}
                <div className="absolute bottom-6 left-6 text-white z-20">
                  <span className="bg-orange-500 text-sm px-3 py-1 rounded-md font-semibold">
                    {product.category}
                  </span>
                  <h3 className="text-2xl font-bold mt-3">{product.title}</h3>
                  <a
                    href={product.link}
                    className="mt-3 inline-block text-sm font-medium underline hover:text-orange-400 transition"
                  >
                    Discover More →
                  </a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
