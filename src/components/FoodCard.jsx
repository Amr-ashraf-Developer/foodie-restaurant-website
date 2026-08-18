import {
  ShoppingCart,
  Heart,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { getFoodText, getFoodPrice, formatPrice } from "../utils/food";

function FoodCard({ food }) {

  const {
    addToCart,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
  } = useCart();

  const { language, t } = useLanguage();
  const foodText = getFoodText(food, language);
  const favorite = isFavorite(food.id);

  const handleFavorite = () => {

    if (favorite) {

      removeFromFavorites(food.id);

    } else {

      addToFavorites(food);

    }

  };

  return (

    <div className="food-card">

      <div className="food-image-wrapper">

        <Link
          to={`/menu/${food.id}`}
        >
          <img
            src={food.image}
            alt={foodText.name}
          />
        </Link>

        <button
          className={
            favorite
              ? "favorite-btn active"
              : "favorite-btn"
          }
          onClick={handleFavorite}
        >

          <Heart
            size={20}
            fill={
              favorite
                ? "currentColor"
                : "none"
            }
          />

        </button>

      </div>

      <div className="food-info">

        <span className="category">
          {t("categories", food.category)}
        </span>

        <Link
          to={`/menu/${food.id}`}
        >
          <h3>
            {foodText.name}
          </h3>
        </Link>

        <p>
          {foodText.description}
        </p>

        <div className="food-bottom">

          <strong>
            {formatPrice(getFoodPrice(food, language), language)}
          </strong>

          <button
            onClick={() =>
              addToCart(food)
            }
          >
            <ShoppingCart size={18} />
            {t("menu", "add")}
          </button>

        </div>

      </div>

    </div>

  );
}

export default FoodCard;