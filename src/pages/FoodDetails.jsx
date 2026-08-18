import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Plus,
  Star,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { getFoodText, getFoodPrice, formatPrice } from "../utils/food";
import { useLanguage } from "../context/LanguageContext";

import foods from "../data/foods";

function FoodDetails() {
  const { id } = useParams();

  const { addToCart, favorites, toggleFavorite } =
    useCart();

  const { t, language } = useLanguage();

  const food = foods.find(
    (item) => item.id === Number(id)
  );

  if (!food) {
    return (
      <main className="empty-state">
        <h2>
          {t("menu", "noFood")}
        </h2>

        <Link
          to="/menu"
          className="primary-btn"
        >
          {t("foodDetails", "backToMenu")}
        </Link>
      </main>
    );
  }

  const isFavorite = favorites.some(
    (item) => item.id === food.id
  );

  return (
    <main className="food-details">

      {/* Back */}
      <Link
        to="/menu"
        className="back-link"
      >
        <ArrowLeft size={18} />

        {t(
          "foodDetails",
          "backToMenu"
        )}
      </Link>

      <section className="details-container">

        {/* Image */}
        <div className="details-image">
          <img
            src={food.image}
            alt={getFoodText(food, language).name}
          />
        </div>

        {/* Content */}
        <div className="details-content">

          {/* Category */}
          <span className="details-category">
            {t(
              "categories",
              food.category
            )}
          </span>

          {/* Name */}
          <h1>
            {getFoodText(food, language).name}
          </h1>

          {/* Rating */}
          <div className="rating">

            <Star
              size={18}
              fill="currentColor"
            />

            <span>
              {food.rating}
            </span>

            <small>
              {t(
                "foodDetails",
                "rating"
              )}
            </small>

          </div>

          {/* Description */}
          <p className="details-description">
            {getFoodText(food, language).description}
          </p>

          {/* Price */}
          <strong className="details-price">
            {formatPrice(getFoodPrice(food, language), language)}
          </strong>

          {/* Actions */}
          <div className="details-actions">

            <button
              type="button"
              className="primary-btn"
              onClick={() =>
                addToCart(food)
              }
            >
              <Plus size={19} />

              {t(
                "foodDetails",
                "addToCart"
              )}
            </button>

            <button
              type="button"
              className={
                isFavorite
                  ? "favorite-large active"
                  : "favorite-large"
              }
              onClick={() =>
                toggleFavorite(food)
              }
            >
              <Heart
                size={21}
                fill={
                  isFavorite
                    ? "currentColor"
                    : "none"
                }
              />
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}

export default FoodDetails;