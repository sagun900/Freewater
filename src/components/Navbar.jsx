import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white sticky top-0 z-50">

      <nav className="w-full flex items-center justify-center gap-4 sm:gap-8 px-3 py-3 text-gray-600 text-[10px] xs:text-[11px] sm:text-sm md:text-base lg:text-lg">
        <Link to="/" className="hover:text-blue-500 transition">
          Home
        </Link>
        <Link to="/book" className="hover:text-blue-500 transition">
          Book
        </Link>
        <Link to="/advertise" className="hover:text-blue-500 transition">
          Advertise
        </Link>
        <Link
          to="/"
          className="text-base sm:text-xl md:text-2xl font-bold text-blue-600 mx-2"
        >
          FreeWater®
        </Link>
        <Link to="/distribute" className="hover:text-blue-500 transition">
          Distribute
        </Link>
        <Link to="/faq" className="hover:text-blue-500 transition">
          FAQ
        </Link>
        <Link to="/contact" className="hover:text-blue-500 transition">
          Contact
        </Link>
      </nav>
    </header>
  );
}
