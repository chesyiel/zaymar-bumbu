import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/footer";

import Home from "./pages/home";
import AboutUs from "./pages/about";
import ContactUs from "./pages/contactUs";
import Products from "./pages/products";
import BumbuDaging from "./pages/products/bumbuDaging";
import BumbuNasi from "./pages/products/bumbuNasi";
import BumbuDapur from "./pages/products/bumbuDapur";
import BumbuAyam from "./pages/products/bumbuAyam";
import DetailBumbuDaging from "./pages/products/detailBumbuDaging";
import DetailBumbuNasi from "./pages/products/detailBumbuNasi";
import DetailBumbuAyam from "./pages/products/detailBumbuAyam";
import DetailBumbuDapur from "./pages/products/detailBumbuDapur";

function AppContent() {
  const location = useLocation();

  return (
    <>
      {/* Navbar muncul di semua halaman */}
      <Navbar />

      {/* Semua halaman utama */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/products" element={<Products />} />

        {/* Kategori Produk */}
        <Route path="/bumbu-daging" element={<BumbuDaging />} />
        <Route path="/bumbu-nasi" element={<BumbuNasi />} />
        <Route path="/bumbu-ayam" element={<BumbuAyam />} />
        <Route path="/bumbu-dapur" element={<BumbuDapur />} />

        {/* Detail Produk */}
        <Route path="/bumbu-daging/:slug" element={<DetailBumbuDaging />} />
        <Route path="/bumbu-nasi/:slug" element={<DetailBumbuNasi />} />
        <Route path="/bumbu-ayam/:slug" element={<DetailBumbuAyam />} />
        <Route path="/bumbu-dapur/:slug" element={<DetailBumbuDapur />} />
      </Routes>

      {/* Footer tampil di semua halaman */}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
