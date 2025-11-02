import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialSection() {
  const testimonials = [
    {
      name: "afkarul0211",
      text: "Sie rebohnya mantappp",
    },
    {
      name: "kasmaliza95",
      text: "Belum coba yang varian ini, tp kalau dr zaymar emng enak sih udh coba varian yg lain",
    },
    {
      name: "oppaoyen",
      text: "Enak bnget kayak mie abng abng warung",
    },
    {
      name: "ralitha",
      text: "enak bumbunya asli Aceh, original juga kok ini bener bener terpercaya",
    },
    {
      name: "hvsm0pqe6v",
      text: "enak gurih, pokoknya mntul lah dilidah",
    },
    
  ];

  return (
    <section className="py-16 bg-gray-50 relative">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Judul */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold mb-10 text-red-600"
        >
          Apa Kata <span className="text-yellow-400">Pelanggan?</span>
        </motion.h2>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          spaceBetween={40}
          slidesPerView={1}
          speed={900}
          breakpoints={{
            768: { slidesPerView: 2 },
          }}
          className="pb-16 overflow-visible"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-md p-6 flex flex-col sm:flex-row items-start space-x-4 relative h-[230px] sm:h-[200px]"
              >
                <div className="text-left">
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                  <p className="text-yellow-400 text-lg mb-2">★★★★★</p>
                  <p className="text-gray-600 text-sm line-clamp-4">{item.text}</p>
                </div>

                {/* Efek balon */}
                <div className="absolute -bottom-3 left-10 w-4 h-4 bg-white rotate-45 shadow-md"></div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Tombol Navigasi */}
        <div className="absolute top-1/2 left-4 transform -translate-y-1/2 z-10">
          <button className="custom-prev bg-yellow-500 hover:bg-yellow-400 text-white p-3 rounded-full shadow-lg transition">
            <ChevronLeft size={28} />
          </button>
        </div>
        <div className="absolute top-1/2 right-4 transform -translate-y-1/2 z-10">
          <button className="custom-next bg-yellow-500 hover:bg-yellow-400 text-white p-3 rounded-full shadow-lg transition">
            <ChevronRight size={28} />
          </button>
        </div>
      </div>

      {/* Styling Pagination */}
      <style jsx>{`
        .swiper-pagination {
          bottom: -40px !important; /* biar di luar section */
        }
        .swiper-pagination-bullet {
          background-color: #facc15 !important;
          opacity: 0.7 !important;
        }
        .swiper-pagination-bullet-active {
          background-color: #eab308 !important;
          opacity: 1 !important;
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
}
