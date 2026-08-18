import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import FoodDetails from "./pages/FoodDetails";
import Favorites from "./pages/Favorites";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Contact from "./pages/Contact";

import { CartProvider } from "./context/CartContext";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <CartProvider>

        <BrowserRouter>

          <Navbar />

          <Routes>

            {/* Home */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* Menu */}
            <Route
              path="/menu"
              element={<Menu />}
            />

            {/* Food Details */}
            <Route
              path="/menu/:id"
              element={<FoodDetails />}
            />

            {/* Favorites */}
            <Route
              path="/favorites"
              element={<Favorites />}
            />

            {/* Cart */}
            <Route
              path="/cart"
              element={<Cart />}
            />

            {/* Checkout */}
            <Route
              path="/checkout"
              element={<Checkout />}
            />

            {/* About */}
            <Route
              path="/about"
              element={<About />}
            />

            {/* Contact */}
            <Route
              path="/contact"
              element={<Contact />}
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="empty-state">
                  <h1>404</h1>

                  <p>
                    Page not found
                  </p>
                </div>
              }
            />

          </Routes>

          <Footer />

        </BrowserRouter>

      </CartProvider>
    </LanguageProvider>
  );
}

export default App;