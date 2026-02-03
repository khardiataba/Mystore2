import { Link } from "react-router-dom";

export default function Navbar({ cart }) {
  // S'assurer que cart est un tableau
  const total = cart ? cart.reduce((sum, item) => sum + item.prix, 0) : 0;

  return (
    <nav className="fixed w-full top-0 z-50 bg-black/10 backdrop-blur-lg p-4 flex justify-between items-center text-white">
      <Link to="/" className="flex items-center gap-2">
        <img
          className="w-10"
          src="/Logoboutique.jpg"
          alt="Logo Boutique"
        />
        <span className="text-2xl font-bold">Sublime Allure</span>
      </Link>

      <div className="hidden md:flex gap-6 items-center">
        <Link to="/" className="hover:text-purple-400">
          Accueil
        </Link>
        <Link to="/shop" className="hover:text-purple-400">
          Boutique
        </Link>
        <Link to="/contact" className="hover:text-purple-400">
          Contact
        </Link>
        <Link to="/shop" className="relative">
          Panier ({cart?.length || 0}) - {total} FCFA
        </Link>
      </div>
    </nav>
  );
}
