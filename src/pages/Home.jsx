import { Link } from "react-router-dom";
import {
  Truck,
  Leaf,
  Award,
  ArrowRight,
  Star,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import { getFoodText, getFoodPrice, formatPrice } from "../utils/food";
import foods from "../data/foods";

function Home() {
  const { t, language } = useLanguage();

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-subtitle">{t("home", "welcome")}</span>
          <h1>{t("home", "title")}</h1>
          <p>{t("home", "description")}</p>

          <div className="hero-buttons">
            <Link to="/menu" className="primary-btn">
              {t("home", "orderNow")}
              <ArrowRight size={18} />
            </Link>

            <Link to="/about" className="secondary-btn">
              {t("home", "aboutUs")}
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature">
          <Truck size={32} />
          <div>
            <h3>{t("home", "fastDelivery")}</h3>
            <p>{t("home", "fastDeliveryText")}</p>
          </div>
        </div>

        <div className="feature">
          <Leaf size={32} />
          <div>
            <h3>{t("home", "freshFood")}</h3>
            <p>{t("home", "freshFoodText")}</p>
          </div>
        </div>

        <div className="feature">
          <Award size={32} />
          <div>
            <h3>{t("home", "bestQuality")}</h3>
            <p>{t("home", "bestQualityText")}</p>
          </div>
        </div>
      </section>

      <section className="popular-section">
        <div className="section-header">
          <div>
            <span>{t("home", "specials")}</span>
            <h2>{t("home", "popularDishes")}</h2>
            <p>{t("home", "popularDescription")}</p>
          </div>

          <Link to="/menu" className="view-all">
            {t("home", "viewMenu")}
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="food-grid">
          {foods.slice(0, 4).map((food) => {
            const foodText = getFoodText(food, language);

            return (
              <div className="food-card" key={food.id}>
                <div className="food-image-wrapper">
                  <Link to={`/menu/${food.id}`}>
                    <img src={food.image} alt={foodText.name} />
                  </Link>
                </div>

                <div className="food-card-content">
                  <span>{t("categories", food.category)}</span>
                  <h3>{foodText.name}</h3>

                  <div className="food-rating">
                    <Star size={17} fill="currentColor" />
                    <span>{food.rating}</span>
                  </div>

                  <div className="food-card-bottom">
                    <strong>
                      {formatPrice(getFoodPrice(food, language), language)}
                    </strong>

                    <Link
                      to={`/menu/${food.id}`}
                      className="small-btn"
                    >
                      {t("home", "viewDetails")}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="home-cta">
        <div>
          <span>{t("home", "hungry")}</span>
          <h2>{t("home", "ctaTitle")}</h2>
          <p>{t("home", "ctaDescription")}</p>

          <Link to="/menu" className="primary-btn">
            {t("home", "orderNow")}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;
