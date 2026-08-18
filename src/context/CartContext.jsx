import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useLanguage } from "./LanguageContext";
import foods from "../data/foods";
import { getFoodPrice } from "../utils/food";

const CartContext = createContext();

function getSavedData(key, defaultValue) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
}

export function CartProvider({ children }) {
  const { language } = useLanguage();

  const [cart, setCart] = useState(() =>
    getSavedData("foodie-cart", [])
  );

  const [favorites, setFavorites] = useState(() =>
    getSavedData("foodie-favorites", [])
  );

  const [darkMode, setDarkMode] = useState(() =>
    localStorage.getItem("foodie-dark-mode") === "true"
  );

  useEffect(() => {
    localStorage.setItem("foodie-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("foodie-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("foodie-dark-mode", darkMode);
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  const addToCart = (food) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === food.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...food, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleFavorite = (food) => {
    setFavorites((currentFavorites) =>
      currentFavorites.some((item) => item.id === food.id)
        ? currentFavorites.filter((item) => item.id !== food.id)
        : [...currentFavorites, food]
    );
  };

  const clearCart = () => setCart([]);

  const addToFavorites = (food) => {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some((item) => item.id === food.id);
      return exists ? currentFavorites : [...currentFavorites, food];
    });
  };

  const removeFromFavorites = (id) => {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((item) => item.id !== id)
    );
  };

  const isFavorite = (id) =>
    favorites.some((item) => item.id === id);

  const toggleDarkMode = () => {
    setDarkMode((current) => !current);
  };

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce((total, item) => {
    const currentFood = foods.find((food) => food.id === item.id) || item;
    return total + getFoodPrice(currentFood, language) * item.quantity;
  }, 0);

  // Egypt: free delivery, Germany: a realistic small delivery fee.
  const delivery = language === "de" ? 2.99 : 0;
  const total = subtotal + delivery;

  return (
    <CartContext.Provider
      value={{
        cart,
        favorites,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        toggleFavorite,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        totalItems,
        totalPrice: subtotal,
        subtotal,
        delivery,
        total,
        darkMode,
        toggleDarkMode,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
