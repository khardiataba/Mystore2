import React from "react";

export default function Cart({ cart, setCart }) {
  // Supprimer un produit
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Augmenter quantité
  const increaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Diminuer quantité
  const decreaseQuantity = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
          : item
      )
    );
  };

  // Calcul du total
  const total = cart.reduce((acc, item) => acc + item.prix * item.quantity, 0);

  return (
    <div className="p-6 bg-white shadow-lg rounded-xl max-w-3xl mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">Votre Panier</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Votre panier est vide.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b pb-2"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image.trim()}
                  alt={item.nom}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold">{item.nom}</h3>
                  <p className="text-gray-500">{item.prix} FCFA</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => increaseQuantity(item.id)}
                  className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-4 text-red-500 hover:text-red-700"
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between mt-4 font-bold text-lg">
            <span>Total :</span>
            <span>{total} FCFA</span>
          </div>

          <button className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition">
            Passer à la caisse
          </button>
        </div>
      )}
    </div>
  );
}
