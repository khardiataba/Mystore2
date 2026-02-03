import { Link } from "react-router-dom";

export default function ProductCard({ produit, cart, setCart }) {
  if (!produit) return null; // <-- sécurité si produit undefined

  const { id, nom, prix, description, image } = produit;

  const handleAddToCart = () => {
    setCart([...cart, { ...produit, quantity: 1 }]);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center">
      <img
        src={image}
        alt={nom}
        className="w-full h-64 object-cover rounded-md mb-4"
      />
      <h2 className="text-xl font-bold mb-2">{nom}</h2>
      <p className="text-gray-600 mb-2">{description}</p>
      <p className="font-semibold mb-4">{prix} FCFA</p>

      <div className="flex gap-2">
        <Link
          to={`/product/${id}`}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
        >
          Voir produit
        </Link>

        <button
          onClick={handleAddToCart}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Ajouter au panier
        </button>
      </div>
    </div>
  );
}
