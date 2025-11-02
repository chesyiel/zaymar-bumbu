import { Link } from "react-router-dom";
import { useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import CategoryDropdown from "./categoryDropdown";

export default function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setShowDropdown(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setShowDropdown(false), 200);
  };

  const handleClickToggle = () => {
    setShowDropdown((prev) => !prev);
  };

  return (
    <header className="sticky top-0 w-full bg-white shadow-md z-50">
      {/* ===== LOGO + HAMBURGER (MOBILE) ===== */}
      <div className="flex justify-between items-center py-4 border-b border-gray-200 px-4 md:justify-center relative">
        {/* Logo di tengah */}
        <img
          src="/images/logo.jpg"
          alt="Logo"
          className="w-24 h-24 md:w-32 md:h-32 object-contain mx-auto"
        />

        {/* Hamburger di kanan (hanya tampil di mobile) */}
        <button
          className="text-red-600 md:hidden absolute right-4"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* ===== NAVBAR MENU (DESKTOP) ===== */}
      <nav className="hidden md:flex flex-col items-center py-3 relative">
        <div className="flex space-x-10 text-red-500 font-semibold text-lg">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>

          {/* Dropdown Produk */}
          <div
            className="relative cursor-pointer select-none"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClickToggle}
          >
            <span className="hover:text-red-700 flex items-center gap-1">
              Products ▾
            </span>
            {showDropdown && (
              <CategoryDropdown setShowDropdown={setShowDropdown} />
            )}
          </div>

          <Link to="/contact">Contact Us</Link>
        </div>
      </nav>

      {/* ===== NAVBAR MENU (MOBILE) ===== */}
      {mobileMenu && (
        <div className="md:hidden flex flex-col items-center space-y-4 py-4 border-t border-gray-200 bg-white shadow-md animate-slideDown">
          <Link to="/" onClick={() => setMobileMenu(false)}>
            Home
          </Link>
          <Link to="/about" onClick={() => setMobileMenu(false)}>
            About Us
          </Link>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-1"
          >
            Products ▾
          </button>
          {showDropdown && (
            <CategoryDropdown setShowDropdown={setShowDropdown} />
          )}
          <Link to="/contact" onClick={() => setMobileMenu(false)}>
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
