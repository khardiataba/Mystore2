import ProductCard from "../Components/ProductCard";
import Products from "../Data/Products";
import { useState } from "react";

export default function Shop({ cart, setCart }) {
  const [showMessage, setShowMessage] = useState(false);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 2000);
  };

  return (
    <div className="pt-24 px-4 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Boutique Homme & Femme
      </h1>

      {showMessage && (
        <div className="mb-4 text-center bg-purple-200 text-purple-800 p-2 rounded animate-bounce">
          Produit ajouté au panier !
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {Products.map((p) => (
          <ProductCard
            key={p.id}
            produit={p}
            cart={cart}
            setCart={handleAddToCart} // on transmet handleAddToCart
          />
        ))}
      </div>
    </div>
  );
}
