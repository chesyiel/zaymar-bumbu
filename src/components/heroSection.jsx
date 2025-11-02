import { useState, useEffect } from "react";

const slides = [
  { image: "/images/slider1.png", text: "CITA RASA NUSANTARA DALAM SATU KEMASAN" },
  { image: "/images/slider2.png", text: "BUMBU FRESH, MASAK TANPA RIBET" },
  { image: "/images/slider3.png", text: "DARI DAPUR KAMI UNTUK HIDANGAN SPESIALMU" },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  // Auto-slide setiap 4 detik
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative h-[90vh] sm:h-screen w-full overflow-hidden">
      {/* Semua slide ditumpuk, hanya satu yang aktif */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="absolute inset-0 bg-black opacity-30" />
          <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-6">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4 animate-slideUp leading-snug sm:leading-tight">
              {slide.text}
            </h1>
            <p className="text-base sm:text-lg animate-slideUp delay-200">
              Since 2020
            </p>
          </div>
        </div>
      ))}

      {/* Tombol navigasi (lebih kecil dan geser sedikit di mobile) */}
      <button
        onClick={prevSlide}
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 bg-red-600 text-white p-2 sm:p-3 rounded-full hover:bg-black/60 transition z-30 text-lg sm:text-2xl"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 bg-red-600 text-white p-2 sm:p-3 rounded-full hover:bg-black/60 transition z-30 text-lg sm:text-2xl"
      >
        ❯
      </button>

      {/* Indikator bulat */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 sm:gap-3 z-30">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full cursor-pointer transition ${
              current === index ? "bg-yellow-400 scale-110" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
