import Navbar from "../components/navbar";
import Footer from "../components/footer";

export default function ContactUs() {
  return (
    <>
      <section className="p-10 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Hubungi Kami</h2>
        <p className="text-gray-600 mb-6">
          Ada pertanyaan? Silakan hubungi kami melalui WhatsApp atau email.
        </p>
        <div className="flex justify-center gap-4">
          <a href="https://wa.me/6281219103076" target="_blank" className="bg-yellow-500 text-white px-6 py-2 rounded-lg">
            WhatsApp
          </a>
          <a href="mailto:zaymarbumbu@gmail.com" className="bg-red-600 text-white px-6 py-2 rounded-lg">
            Email
          </a>
        </div>
      </section>
    </>
  );
}
