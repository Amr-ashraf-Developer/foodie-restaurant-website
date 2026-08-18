import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";
import { getFoodText, getFoodPrice, formatPrice } from "../utils/food";

function Checkout() {
  const {
    cart,
    total,
    clearCart,
  } = useCart();

  const { t, language } = useLanguage();

  const [formData, setFormData] =
    useState({
      name: "",
      phone: "",
      address: "",
      payment: "cash",
    });

  const [ordered, setOrdered] =
    useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setOrdered(true);

    clearCart();
  };

  if (ordered) {
    return (
      <main className="checkout-success">

        <CheckCircle size={80} />

        <h1>
          {t(
            "checkout",
            "successTitle"
          )}
        </h1>

        <p>
          {t(
            "checkout",
            "successText"
          )}
        </p>

        <Link
          to="/"
          className="primary-btn"
        >
          {t(
            "checkout",
            "backHome"
          )}
        </Link>

      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="empty-state">

        <h2>
          {t(
            "cart",
            "emptyTitle"
          )}
        </h2>

        <Link
          to="/menu"
          className="primary-btn"
        >
          {t(
            "cart",
            "browseMenu"
          )}
        </Link>

      </main>
    );
  }

  return (
    <main className="page">

      <section className="page-header">

        <span>
          {t(
            "checkout",
            "titleSmall"
          )}
        </span>

        <h1>
          {t(
            "checkout",
            "title"
          )}
        </h1>

        <p>
          {t(
            "checkout",
            "description"
          )}
        </p>

      </section>


      <section className="checkout-container">

        <form
          className="checkout-form"
          onSubmit={handleSubmit}
        >

          <h2>
            {t(
              "checkout",
              "deliveryInformation"
            )}
          </h2>


          <label>
            {t(
              "checkout",
              "fullName"
            )}
          </label>

          <input
            type="text"
            name="name"
            placeholder={t(
              "checkout",
              "namePlaceholder"
            )}
            value={formData.name}
            onChange={handleChange}
            required
          />


          <label>
            {t(
              "checkout",
              "phone"
            )}
          </label>

          <input
            type="tel"
            name="phone"
            placeholder={t(
              "checkout",
              "phonePlaceholder"
            )}
            value={formData.phone}
            onChange={handleChange}
            required
          />


          <label>
            {t(
              "checkout",
              "address"
            )}
          </label>

          <textarea
            name="address"
            rows="5"
            placeholder={t(
              "checkout",
              "addressPlaceholder"
            )}
            value={formData.address}
            onChange={handleChange}
            required
          />


          <h2>
            {t(
              "checkout",
              "payment"
            )}
          </h2>


          <label className="payment-option">

            <input
              type="radio"
              name="payment"
              value="cash"
              checked={
                formData.payment === "cash"
              }
              onChange={handleChange}
            />

            {t(
              "checkout",
              "cash"
            )}

          </label>


          <label className="payment-option">

            <input
              type="radio"
              name="payment"
              value="card"
              checked={
                formData.payment === "card"
              }
              onChange={handleChange}
            />

            {t(
              "checkout",
              "card"
            )}

          </label>


          <label className="payment-option">

            <input
              type="radio"
              name="payment"
              value="vodafone"
              checked={
                formData.payment === "vodafone"
              }
              onChange={handleChange}
            />

            {t(
              "checkout",
              "vodafone"
            )}

          </label>


          <button
            type="submit"
            className="primary-btn"
          >
            {t(
              "checkout",
              "placeOrder"
            )}
          </button>


          <Link
            to="/cart"
            className="back-link"
          >
            <ArrowLeft size={18} />

            {t(
              "checkout",
              "backCart"
            )}
          </Link>

        </form>


        {/* Summary */}
        <aside className="checkout-summary">

          <h2>
            {t(
              "checkout",
              "orderSummary"
            )}
          </h2>

          {cart.map((item) => (

            <div
              className="checkout-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={getFoodText(item, language).name}
              />

              <div>

                <h4>
                  {getFoodText(item, language).name}
                </h4>

                <span>
                  {item.quantity} ×{" "}
                  {formatPrice(getFoodPrice(item, language), language)}
                </span>

              </div>

            </div>

          ))}


          <div className="summary-total">

            <span>
              {t(
                "cart",
                "total"
              )}
            </span>

            <strong>
              {formatPrice(total, language)}
            </strong>

          </div>

        </aside>

      </section>

    </main>
  );
}

export default Checkout;