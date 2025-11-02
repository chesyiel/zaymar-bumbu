import { Link } from "react-router-dom";

export default function CategoryDropdown({ setShowDropdown }) {
  return (
    <div
      className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg"
      onClick={(e) => e.stopPropagation()} // cegah dropdown langsung nutup
    >
      <ul className="py-2 text-red-600 font-semibold">
        <li>
          <Link
            to="/bumbu-daging"
            onClick={() => setShowDropdown(false)}
            className="block px-4 py-2 hover:bg-gray-100"
          >
            Aneka Bumbu Daging
          </Link>
        </li>
        <li>
          <Link
            to="/bumbu-nasi"
            onClick={() => setShowDropdown(false)}
            className="block px-4 py-2 hover:bg-gray-100"
          >
            Aneka Bumbu Nasi
          </Link>
        </li>
        <li>
          <Link
            to="/bumbu-dapur"
            onClick={() => setShowDropdown(false)}
            className="block px-4 py-2 hover:bg-gray-100"
          >
            Aneka Bumbu Dapur
          </Link>
        </li>
        <li>
          <Link
            to="/bumbu-ayam"
            onClick={() => setShowDropdown(false)}
            className="block px-4 py-2 hover:bg-gray-100"
          >
            Aneka Bumbu Ayam
          </Link>
        </li>
      </ul>
    </div>
  );
}
