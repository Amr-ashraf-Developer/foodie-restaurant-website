import { useMemo, useState } from "react";
import {
  Search,
  Heart,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useLanguage } from "../context/LanguageContext";
import { useCart } from "../context/CartContext";
import {
  getFoodText,
  getFoodPrice,
  formatPrice,
} from "../utils/food";

import foods from "../data/foods";

function Menu() {
  const { t, language } = useLanguage();

  const {
    addToCart,
    favorites,
    toggleFavorite,
  } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] =
    useState("All");

  const categories = [
    "All",
    "Pizza",
    "Burger",
    "Pasta",
    "Chicken",
    "Dessert",
    "Juice",
  ];

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const foodText = getFoodText(
        food,
        language
      );

      const matchesSearch =
        foodText.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesCategory =
        category === "All" ||
        food.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [search, category, language]);

  return (
    <main className="page">

      {/* Page Header */}
      <section className="page-header">

        <span>
          {t("menu", "titleSmall")}
        </span>

        <h1>
          {t("menu", "title")}
        </h1>

        <p>
          {t("menu", "description")}
        </p>

      </section>

      {/* Menu Section */}
      <section className="menu-section">

        {/* Search */}
        <div className="search-box">

          <Search size={20} />

          <input
            type="text"
            placeholder={t(
              "menu",
              "search"
            )}
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        {/* Categories */}
        <div className="categories">

          {categories.map((item) => (

            <button
              key={item}
              type="button"
              className={
                category === item
                  ? "category-btn active"
                  : "category-btn"
              }
              onClick={() =>
                setCategory(item)
              }
            >
              {item === "All"
                ? t("menu", "all")
                : t(
                    "categories",
                    item
                  )}
            </button>

          ))}

        </div>

        {/* Food Grid */}
        {filteredFoods.length > 0 ? (

          <div className="food-grid">

            {filteredFoods.map((food) => {

              const isFavorite =
                favorites.some(
                  (item) =>
                    item.id === food.id
                );

              const foodText =
                getFoodText(
                  food,
                  language
                );

              return (

                <div
                  className="food-card"
                  key={food.id}
                >

                  {/* Image */}
                  <div className="food-image-wrapper">

                    <img
                      src={food.image}
                      alt={foodText.name}
                    />

                    <button
                      type="button"
                      className={
                        isFavorite
                          ? "favorite-btn active"
                          : "favorite-btn"
                      }
                      onClick={() =>
                        toggleFavorite(food)
                      }
                    >
                      <Heart
                        size={19}
                        fill={
                          isFavorite
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                  </div>

                  {/* Content */}
                  <div className="food-card-content">

                    <span>
                      {t(
                        "categories",
                        food.category
                      )}
                    </span>

                    <h3>
                      {foodText.name}
                    </h3>

                    <p>
                      {foodText.description}
                    </p>

                    {/* Bottom */}
                    <div className="food-card-bottom">

                      {/* Price */}
                      <strong>
                        {formatPrice(
                          getFoodPrice(food, language),
                          language
                        )}
                      </strong>

                      {/* Actions */}
                      <div className="food-actions">

                        <Link
                          to={`/menu/${food.id}`}
                          className="small-btn"
                        >
                          {t(
                            "menu",
                            "view"
                          )}
                        </Link>

                        <button
                          type="button"
                          className="add-btn"
                          onClick={() =>
                            addToCart(food)
                          }
                        >
                          <Plus size={18} />

                          {t(
                            "menu",
                            "add"
                          )}
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              );
            })}

          </div>

        ) : (

          /* Empty State */
          <div className="empty-state">

            <h2>
              {t(
                "menu",
                "noFood"
              )}
            </h2>

            <p>
              {t(
                "menu",
                "tryAnother"
              )}
            </p>

          </div>

        )}

      </section>

    </main>
  );
}

export default Menu;