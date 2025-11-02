import Navbar from "../components/navbar";
import Footer from "../components/footer";
import HeroSection from "../components/heroSection";
import OurProducts from "../components/ourProducts";
import TestimonialSection from "../components/testimonialSection";


export default function Home() {
  return (
    <>
      <HeroSection />



    

      
{/* About Us Section */}
<section className="py-16 px-6 bg-gradient-to-b from-yellow-50 to-white">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    
    {/* Gambar di kiri */}
    <div className="flex justify-center">
      <img
        src="/images/bumbu.png"
        alt="About Us"
        className="rounded-3xl shadow-xl w-full max-w-lg md:max-w-xl object-cover transform hover:scale-105 transition duration-500"
      />
    </div>

    {/* Kotak teks di kanan */}
    <div className="bg-yellow-400/90 rounded-3xl shadow-lg p-8 md:p-10 backdrop-blur-sm">
      <h2 className="text-4xl font-extrabold mb-4 text-red-700 text-center md:text-left">
        About Us
      </h2>
      <p className="text-black mb-6 text-justify leading-relaxed">
        <strong>Zaymar Bumbu</strong> hadir untuk memudahkan konsumen dalam memenuhi kebutuhan harian
        dengan bumbu masakan praktis dan cita rasa otentik khas nusantara.
      </p>

      <h3 className="text-2xl font-bold mb-2 text-red-700">Visi</h3>
      <p className="text-black mb-4 leading-relaxed text-justify">
        Menjadi bagian dari setiap momen istimewa keluarga Indonesia dengan menghadirkan bumbu masakan praktis,
        sehat, dan penuh cita rasa otentik yang meningkatkan kelezatan setiap hidangan.
      </p>

      <h3 className="text-2xl font-bold mb-2 text-red-700">Misi</h3>
      <ul className="list-disc pl-5 text-black space-y-2 leading-relaxed">
        <li>Mengembangkan produk bumbu instan dengan resep turun-temurun yang dikemas modern dan mudah digunakan.</li>
        <li>Menawarkan berbagai varian rasa yang mengikuti tren kuliner terkini.</li>
        <li>Menghadirkan produk dari bahan alami, tanpa pengawet, dan aman dikonsumsi.</li>
        <li>Melakukan riset dan inovasi untuk menciptakan cita rasa baru sesuai selera konsumen.</li>
      </ul>
    </div>
  </div>
</section>


{/* Highlight */}
<section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto text-center">
    {/* Judul */}
    <h2 className="text-3xl font-bold text-red-600 mb-10">Highlights</h2>

    {/* Grid isi */}
    <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
      {/* Item */}
      <div className="flex flex-col items-center">
        <img
          src="/images/bubur-kanji.jpg"
          alt="bubur kanji"
          className="w-28 h-28 object-cover rounded-full shadow-md"
        />
        <p className="mt-3 font-medium text-gray-700">Bubur Kanji</p>
      </div>

      <div className="flex flex-col items-center">
        <img
          src="/images/nasi-mandhi.jpg"
          alt="Nasi Mandhi"
          className="w-28 h-28 object-cover rounded-full shadow-md"
        />
        <p className="mt-3 font-medium text-gray-700">Nasi Mandhi</p>
      </div>

      <div className="flex flex-col items-center">
        <img
          src="/images/bawang-goreng.jpg"
          alt="Salads"
          className="w-28 h-28 object-cover rounded-full shadow-md"
        />
        <p className="mt-3 font-medium text-gray-700">Bawang Goreng</p>
      </div>

      <div className="flex flex-col items-center">
        <img
          src="/images/daging-semur.jpg"
          alt="semur"
          className="w-28 h-28 object-cover rounded-full shadow-md"
        />
        <p className="mt-3 font-medium text-gray-700">Semur</p>
      </div>

      <div className="flex flex-col items-center">
        <img
          src="/images/masak-puteh.jpg"
          alt="masak puteh"
          className="w-28 h-28 object-cover rounded-full shadow-md"
        />
        <p className="mt-3 font-medium text-gray-700">Masak Puteh</p>
      </div>
    </div>
  </div>
</section>


{/*our product*/}
<OurProducts />

{/* Testimonial Section */}
<TestimonialSection />


    </>
  );
}
