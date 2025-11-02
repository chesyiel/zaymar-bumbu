import {
  Instagram,
  Facebook,
  Youtube,
  Music2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-yellow-400 text-gray-800 pt-12 pb-6 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 text-center sm:text-left">
        {/* ===== MEDIA SOSIAL ===== */}
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-red-600 mb-4">
            Media Sosial
          </h3>
          <ul className="space-y-3 text-sm sm:text-base">
            <li>
              <a
                href="https://www.instagram.com/zaymarbumbu?igsh=djJ3Nm5mdWY1aDhs"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start space-x-3 hover:text-red-600 transition"
              >
                <Instagram className="w-5 h-5" />
                <span>@Zaymarbumbu</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.facebook.com/share/176C5e4g9k/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start space-x-3 hover:text-red-600 transition"
              >
                <Facebook className="w-5 h-5" />
                <span>Zaymarbumbu</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.tiktok.com/@zaymarbumbu?_t=ZS-90GQjlSTzn8&_r=1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start space-x-3 hover:text-red-600 transition"
              >
                <Music2 className="w-5 h-5" />
                <span>@Zaymarbumbu</span>
              </a>
            </li>
            <li>
              <a
                href="https://youtube.com/@zaymarbumbu?si=5VJJR_dgTxVQp_2S"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start space-x-3 hover:text-red-600 transition"
              >
                <Youtube className="w-5 h-5" />
                <span>@Zaymarbumbu</span>
              </a>
            </li>
          </ul>
        </div>

        {/* ===== MARKETPLACE ===== */}
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-red-600 mb-4">
            Market Place
          </h3>
          <div className="grid grid-cols-3 gap-4 justify-items-center sm:justify-items-start">
            {/* Shopee */}
            <a
              href="https://s.shopee.co.id/8V03BSQg0A?share_channel_code=1"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-3 shadow hover:shadow-md transition hover:scale-105 flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24"
            >
              <img
                src="/images/shopee2.png"
                alt="Shopee"
                className="h-8 sm:h-10 object-contain mb-1"
              />
            </a>

            {/* Tokopedia */}
            <a
              href="https://share.google/J9fKx0PkazkAiUACU"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-3 shadow hover:shadow-md transition hover:scale-105 flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24"
            >
              <img
                src="/images/tokopedia2.png"
                alt="Tokopedia"
                className="h-8 sm:h-10 object-contain mb-1"
              />
            </a>

            {/* GoFood */}
            <a
              href="https://gofood.link/a/DxPKE71"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-xl p-3 shadow hover:shadow-md transition hover:scale-105 flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24"
            >
              <img
                src="/images/gofood2.png"
                alt="GoFood"
                className="h-8 sm:h-10 object-contain mb-1"
              />
            </a>
          </div>
        </div>

        {/* ===== HUBUNGI KAMI ===== */}
        <div>
          <h3 className="text-lg sm:text-xl font-semibold text-red-600 mb-4">
            Hubungi Kami
          </h3>
          <ul className="space-y-4 text-sm sm:text-base">
            <li className="flex items-start justify-center sm:justify-start space-x-3">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <span className="max-w-xs">
                Jl. Cut Makmum No.7, Beurawe, Kec. Kuta Alam, Kota Banda Aceh,
                Aceh 23124
              </span>
            </li>
            <li className="flex items-center justify-center sm:justify-start space-x-3">
              <Mail className="w-5 h-5" />
              <a
                href="mailto:zaymarbumbu@gmail.com"
                className="hover:text-red-600 transition"
              >
                zaymarbumbu@gmail.com
              </a>
            </li>
            <li className="flex items-center justify-center sm:justify-start space-x-3">
              <Phone className="w-5 h-5" />
              <a
                href="https://wa.me/6281219103076"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-600 transition"
              >
                +62 812-1910-3076
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* ===== COPYRIGHT ===== */}
      <div className="border-t border-yellow-300 mt-10 pt-4 text-center text-gray-700 text-xs sm:text-sm">
        © {new Date().getFullYear()} Zaymarbumbu. All rights reserved.
      </div>
    </footer>
  );
}
