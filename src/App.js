import { useState } from "react";
import { Routes, Route } from "react-router-dom";

// Pages
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import ProductPage from "./Pages/ProductPage";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Dashbord from "./Pages/Dashbord";

// Components
import PrivateRoute from "./Components/PrivateRoute";
import Navbar from "./Components/Navbar";

export default function App() {
  // État d'authentification
  const [isAuth, setIsAuth] = useState(
    localStorage.getItem("auth") === "true"
  );

  // Panier
  const [cart, setCart] = useState([]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar avec panier */}
      <Navbar cart={cart} />

      <Routes>
        <Route path="/" element={<Home cart={cart} setCart={setCart} />} />
        <Route
          path="/shop"
          element={<Shop cart={cart} setCart={setCart} />}
        />
        <Route
          path="/product/:id"
          element={<ProductPage cart={cart} setCart={setCart} />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/login"
          element={<Login isAuth={isAuth} setIsAuth={setIsAuth} />}
        />
        <Route
          path="/dashbord"
          element={
            <PrivateRoute isAuth={isAuth}>
              <Dashbord isAuth={isAuth} setIsAuth={setIsAuth} />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}
