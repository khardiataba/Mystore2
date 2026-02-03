import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Products from "../Data/Products";

export default function ProductPage({ cart, setCart }) {
  const { id } = useParams();
  const product = Products.find((item) => item.id === Number(id));

  // Gestion image principale
  const [mainImage, setMainImage] = useState("");
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    if (product) setMainImage(product.image.trim());
  }, [product]);

  if (!product) {
    return (
      <div className="pt-24 text-center text-red-500 text-xl font-bold">
        Produit introuvable
      </div>
    );
  }

  const handleAddToCart = () => {
    setCart([...cart, product]);
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2000); // message disparaît
  };

  return (
    <div className="pt-24 px-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">{product.nom}</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Images */}
        <div>
          <img
            src={mainImage}
            alt={product.nom}
            className="w-72 md:w-96 rounded-lg shadow-lg transition-transform hover:scale-105"
          />

          {/* Galerie */}
          <div className="flex gap-2 mt-4">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img.trim()}
                alt={`Image ${index + 1}`}
                onClick={() => setMainImage(img.trim())}
                className={`w-16 h-16 object-cover rounded cursor-pointer border-2 ${
                  mainImage === img.trim() ? "border-purple-600" : "border-gray-300"
                } transition-all`}
              />
            ))}
          </div>
        </div>

        {/* Infos produit */}
        <div className="flex flex-col gap-4">
          <p className="text-2xl font-bold text-purple-600">{product.prix} FCFA</p>
          <p>{product.description}</p>
          <p><strong>Catégorie :</strong> {product.category}</p>

          <button
            onClick={handleAddToCart}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
          >
            Ajouter au panier
          </button>

          {showMessage && (
            <div className="mt-2 p-2 bg-purple-200 text-purple-800 rounded animate-bounce">
              Produit ajouté au panier !
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
