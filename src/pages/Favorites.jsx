import { Heart, Plus } from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { getFoodText, getFoodPrice, formatPrice } from "../utils/food";

function Favorites() {
  const {
    favorites,
    toggleFavorite,
    addToCart,
  } = useCart();

  const { t, language } = useLanguage();

  return (
    <main className="page">

      <section className="page-header">

        <span>
          {t(
            "favorites",
            "titleSmall"
          )}
        </span>

        <h1>
          {t(
            "favorites",
            "title"
          )}
        </h1>

        <p>
          {t(
            "favorites",
            "description"
          )}
        </p>

      </section>


      <section className="favorites-section">

        {favorites.length === 0 ? (

          <div className="empty-state">

            <Heart size={55} />

            <h2>
              {t(
                "favorites",
                "emptyTitle"
              )}
            </h2>

            <p>
              {t(
                "favorites",
                "emptyDescription"
              )}
            </p>

            <Link
              to="/menu"
              className="primary-btn"
            >
              {t(
                "favorites",
                "exploreMenu"
              )}
            </Link>

          </div>

        ) : (

          <div className="food-grid">

            {favorites.map((food) => (

              <div
                className="food-card"
                key={food.id}
              >

                <div className="food-image-wrapper">

                  <img
                    src={food.image}
                    alt={getFoodText(food, language).name}
                  />

                  <button
                    className="favorite-btn active"
                    onClick={() =>
                      toggleFavorite(food)
                    }
                  >
                    <Heart
                      size={19}
                      fill="currentColor"
                    />
                  </button>

                </div>


                <div className="food-card-content">

                  <span>
                    {t(
                      "categories",
                      food.category
                    )}
                  </span>

                  <h3>
                    {getFoodText(food, language).name}
                  </h3>

                  <p>
                    {getFoodText(food, language).description}
                  </p>


                  <div className="food-card-bottom">

                    <strong>
                      {formatPrice(getFoodPrice(food, language), language)}
                    </strong>

                    <button
                      className="add-btn"
                      onClick={() =>
                        addToCart(food)
                      }
                    >
                      <Plus size={18} />

                      {t(
                        "favorites",
                        "add"
                      )}
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}

export default Favorites;