import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="font-sans">
      {/* ===== HERO SECTION ===== */}
      <section
  className="relative bg-cover bg-center h-[60vh] flex items-center justify-center"
  style={{
    backgroundImage: "url('/images/about-background.png')",
  }}
>
  <h1 className="relative text-white text-5xl md:text-6xl font-extrabold tracking-wide drop-shadow-2xl">
    ABOUT US
  </h1>
</section>


      {/* ===== ABOUT CONTENT ===== */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* LEFT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <img
            src="/images/about-us-gambarr.png"
            alt="Zaymar Bumbu"
            className="rounded-2xl shadow-xl w-full max-w-md border-4 border-yellow-400 hover:scale-105 transition-transform duration-300"
          />
        </motion.div>

        {/* RIGHT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-5">
            SEJARAH ZAYMAR BUMBU
          </h2>
          <p className="text-black leading-relaxed text-justify">
            Usaha ini diberi nama dengan Zaymar. Nama tersebut diambil dari nama singkatan ketiga anak saya yaitu Zahra, Yusuf dan Maryam, karena harapannya usaha ini akan terus berkembang sampai kepada generasi ke generasi. Usaha ini bergerak di bidang kuliner khususnya aneka bumbu racikan khas Aceh dan juga nasional serta Internasional, seperti bumbu nasi minyak, bumbu bubur kanji rumbi, Bumbu Mie Aceh, bumbu nasi briyani dan bumbu masak lainnya. Selain itu produk bumbu, ada juga produk snack atau cemilan seperti keripik kentang, bawang goreng dan lainnya. 
          </p>
          <p className="text-black leading-relaxed text-justify mt-4">
            Produk Zaymar hadir untuk memudahkan konsumen dalam memenuhi kebutuhan harian. Kemudian dalam pengelolaan usaha Zaymar bertekad mendapatkan modal tanpa Riba, Transparansi dan Amanah serta menjaga hubungan baik dengan mitra bisnis dan mengutamakan warga sekitar.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
