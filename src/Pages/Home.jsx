import React from "react";
import { Link } from "react-router-dom";

// Composants (remontons d'un dossier)
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import ProductCard from "../Components/ProductCard";
import Testimonials from "../Components/Testimonials";
import Footer from "../Components/Footer";

// Données produits
import Products from "../Data/Products";

export default function Home({ cart, setCart }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar cart={cart} />

      {/* Hero Section */}
      <Hero
        title="Mode Homme & Femme"
        subtitle="Découvrez notre collection élégante et tendance pour toutes les occasions"
        buttonText="Voir la boutique"
        buttonLink="/shop"
      />

      {/* Section Produits Populaires */}
      <section className="py-20 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12">Produits Populaires</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {Products.map((product) => (
            <ProductCard
              key={product.id}
              produit={product}
              cart={cart}
              setCart={setCart}
            />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <Testimonials />

      {/* Footer */}
      <Footer />
    </div>
  );
}
