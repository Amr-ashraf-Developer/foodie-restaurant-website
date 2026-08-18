import { useState } from "react";

import {
  Link,
  NavLink,
} from "react-router-dom";

import {
  ShoppingCart,
  Utensils,
  Heart,
  Moon,
  Sun,
  Menu,
  X,
  Languages,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

function Navbar() {
  const {
    totalItems,
    favorites,
    darkMode,
    toggleDarkMode,
  } = useCart();

  const {
    language,
    changeLanguage,
    t,
  } = useLanguage();

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  return (
    <nav className="navbar">

      <Link
        to="/"
        className="logo"
        onClick={closeMobileMenu}
      >
        <Utensils size={28} />

        <span>
          Foodie
        </span>
      </Link>


      <div
        className={
          mobileOpen
            ? "nav-links mobile-open"
            : "nav-links"
        }
      >

        <NavLink
          to="/"
          onClick={closeMobileMenu}
        >
          {t("navbar", "home")}
        </NavLink>

        <NavLink
          to="/menu"
          onClick={closeMobileMenu}
        >
          {t("navbar", "menu")}
        </NavLink>

        <NavLink
          to="/about"
          onClick={closeMobileMenu}
        >
          {t("navbar", "about")}
        </NavLink>

        <NavLink
          to="/contact"
          onClick={closeMobileMenu}
        >
          {t("navbar", "contact")}
        </NavLink>

      </div>


      <div className="nav-actions">

        <div className="language-wrapper">

          <Languages size={18} />

          <select
            className="language-select"
            value={language}
            onChange={(e) =>
              changeLanguage(
                e.target.value
              )
            }
          >

            <option value="en">
              EN
            </option>

            <option value="de">
              DE
            </option>

          </select>

        </div>


        <button
          className="theme-btn"
          onClick={toggleDarkMode}
          type="button"
        >
          {darkMode ? (
            <Sun size={21} />
          ) : (
            <Moon size={21} />
          )}
        </button>


        <Link
          to="/favorites"
          className="favorite-nav"
        >

          <Heart
            size={21}
            fill={
              favorites.length > 0
                ? "currentColor"
                : "none"
            }
          />

          {favorites.length > 0 && (
            <span className="nav-badge">
              {favorites.length}
            </span>
          )}

        </Link>


        <Link
          to="/cart"
          className="cart-btn"
        >

          <ShoppingCart size={21} />

          <span>
            {t(
              "navbar",
              "cart"
            )}
          </span>

          {totalItems > 0 && (
            <span className="cart-count">
              {totalItems}
            </span>
          )}

        </Link>


        <button
          className="mobile-menu-btn"
          onClick={() =>
            setMobileOpen(
              !mobileOpen
            )
          }
          type="button"
        >
          {mobileOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;