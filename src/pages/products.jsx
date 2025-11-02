import { Link } from "react-router-dom";

export default function Products() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-red-100 py-10 px-6 text-center">
      <h1 className="text-4xl font-bold text-red-700 mb-8">Kategori Produk</h1>
      <p className="text-gray-700 mb-10">
        Pilih kategori bumbu untuk melihat produk kami:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
        <Link
          to="/bumbu-daging"
          className="bg-white shadow-md p-6 rounded-lg hover:shadow-2xl transition border-t-4 border-red-400"
        >
          <img
            src="/images/daging.jpg"
            alt="Bumbu Daging"
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h2 className="text-xl font-semibold text-red-700">Bumbu Daging</h2>
        </Link>

        <Link
          to="/bumbu-ayam"
          className="bg-white shadow-md p-6 rounded-lg hover:shadow-2xl transition border-t-4 border-yellow-400"
        >
          <img
            src="/images/ayam.jpg"
            alt="Bumbu Ayam"
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h2 className="text-xl font-semibold text-red-700">Bumbu Ayam</h2>
        </Link>

        <Link
          to="/bumbu-nasi"
          className="bg-white shadow-md p-6 rounded-lg hover:shadow-2xl transition border-t-4 border-green-400"
        >
          <img
            src="/images/nasi.jpg"
            alt="Bumbu Nasi"
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h2 className="text-xl font-semibold text-red-700">Bumbu Nasi</h2>
        </Link>

        <Link
          to="/bumbu-dapur"
          className="bg-white shadow-md p-6 rounded-lg hover:shadow-2xl transition border-t-4 border-orange-400"
        >
          <img
            src="/images/dapur.jpg"
            alt="Bumbu Dapur"
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h2 className="text-xl font-semibold text-red-700">Bumbu Dapur</h2>
        </Link>
      </div>
    </div>
  );
}
