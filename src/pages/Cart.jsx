import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

import { useCart } from "../context/CartContext";
import { useLanguage } from "../context/LanguageContext";

import CartItem from "../components/CartItem";
import { formatPrice } from "../utils/food";

function Cart() {
  const {
    cart,
    subtotal,
    delivery,
    total,
  } = useCart();

  const { t, language } = useLanguage();

  return (
    <main className="page">

      <section className="page-header">

        <span>
          {t("cart", "titleSmall")}
        </span>

        <h1>
          {t("cart", "title")}
        </h1>

      </section>

      {cart.length === 0 ? (

        <section className="empty-state">

          <ShoppingCart size={60} />

          <h2>
            {t(
              "cart",
              "emptyTitle"
            )}
          </h2>

          <p>
            {t(
              "cart",
              "emptyDescription"
            )}
          </p>

          <Link
            to="/menu"
            className="primary-btn"
          >
            {t(
              "cart",
              "browseMenu"
            )}
          </Link>

        </section>

      ) : (

        <section className="cart-section">

          <div className="cart-items">

            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}

          </div>

          <aside className="cart-summary">

            <h2>
              {t(
                "cart",
                "title"
              )}
            </h2>

            <div className="summary-row">

              <span>
                {t(
                  "cart",
                  "subtotal"
                )}
              </span>

              <strong>
                {formatPrice(
                  subtotal,
                  language
                )}
              </strong>

            </div>

            <div className="summary-row">

              <span>
                {t(
                  "cart",
                  "delivery"
                )}
              </span>

              <strong>
                {formatPrice(
                  delivery,
                  language
                )}
              </strong>

            </div>

            <div className="summary-total">

              <span>
                {t(
                  "cart",
                  "total"
                )}
              </span>

              <strong>
                {formatPrice(
                  total,
                  language
                )}
              </strong>

            </div>

            <Link
              to="/checkout"
              className="primary-btn checkout-btn"
            >
              {t(
                "cart",
                "checkout"
              )}
            </Link>

          </aside>

        </section>

      )}

    </main>
  );
}

export default Cart;