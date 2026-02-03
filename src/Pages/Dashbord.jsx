import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Dashbord({ isAuth, setIsAuth }) {
  const navigate = useNavigate();

  // Hooks déclarés toujours en premier
  const [stats] = useState({
    commandes: 12,
    favoris: 5,
    totalDepense: 95000,
  });

  useEffect(() => {
    // Redirection si non connecté
    if (!isAuth) {
      navigate("/login");
    }
  }, [isAuth, navigate]);

  // Si pas connecté, on peut retourner null (mais useState est déjà défini)
  if (!isAuth) return null;

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-6 flex flex-col gap-4">
        <h2 className="text-2xl font-bold mb-4">Dashboard</h2>

        <button
          onClick={() => {
            setIsAuth(false);
            localStorage.removeItem("auth");
            navigate("/login");
          }}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Se déconnecter
        </button>

        <nav className="mt-6 flex flex-col gap-2">
          <a href="#" className="hover:text-purple-400">Mes commandes</a>
          <a href="#" className="hover:text-purple-400">Mes informations</a>
          <a href="#" className="hover:text-purple-400">Paramètres</a>
        </nav>
      </aside>

      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-4">Bienvenue dans votre espace privé</h1>
        <p className="text-gray-700 mb-6">
          Ici, vous pouvez gérer vos commandes, consulter vos informations et accéder aux fonctionnalités réservées aux utilisateurs connectés.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition-transform">
            <h3 className="font-semibold text-xl mb-2">Commandes</h3>
            <p className="text-purple-600 font-bold text-2xl">{stats.commandes}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition-transform">
            <h3 className="font-semibold text-xl mb-2">Favoris</h3>
            <p className="text-purple-600 font-bold text-2xl">{stats.favoris}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:scale-105 transition-transform">
            <h3 className="font-semibold text-xl mb-2">Total dépensé</h3>
            <p className="text-purple-600 font-bold text-2xl">{stats.totalDepense} FCFA</p>
          </div>
        </div>
      </main>
    </div>
  );
}
