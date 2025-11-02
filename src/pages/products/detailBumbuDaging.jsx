import { useParams, Link } from "react-router-dom";
import { productsData } from "../../data/productsData";

export default function DetailBumbuDaging() {
  const { slug } = useParams();
  const product = productsData.bumbuDaging.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <p className="text-xl text-red-600 font-semibold mb-4">Produk tidak ditemukan 😢</p>
        <Link to="/bumbu-daging" className="text-yellow-600 underline hover:text-yellow-700">
          Kembali ke daftar produk
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gradient-to-b from-yellow-50 to-red-50 flex flex-col md:flex-row items-center justify-center py-10 px-6 md:px-20">
      <div className="md:w-1/2 flex justify-center mb-8 md:mb-0">
        <img
          src={product.image}
          alt={product.name}
          className="w-full max-w-sm h-auto rounded-2xl shadow-lg border-4 border-yellow-400"
        />
      </div>

      <div className="md:w-1/2 md:pl-10 flex flex-col space-y-6">
        <h1 className="text-4xl font-bold text-red-700">{product.name}</h1>
        <p className="text-2xl font-semibold text-yellow-600">{product.price}</p>
        <p className="text-gray-700 text-justify leading-relaxed">{product.description}</p>

        <a
          href={`https://wa.me/6281219103076?text=Halo%20Zaymar%20Bumbu!%0ASaya%20ingin%20memesan%20produk%20berikut:%0A-%20Nama%20Produk:%20${encodeURIComponent(
            product.name
          )}%0A-%20Harga:%20${encodeURIComponent(product.price)}%0A-%20Jumlah:%20`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-yellow-500 text-white px-6 py-3 rounded-lg hover:bg-yellow-600 transition duration-300 shadow-md w-fit"
        >
          📱 Beli Sekarang
        </a>

        <Link to="/bumbu-daging" className="text-sm text-yellow-600 underline hover:text-yellow-700">
          ← Kembali ke daftar produk
        </Link>

        <div className="mt-6 aspect-video">
  <iframe
    className="w-full h-full rounded-xl shadow-lg"
    src={product.videoUrl}
    title={product.name}
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  ></iframe>
</div>

      </div>
    </section>
  );
}
