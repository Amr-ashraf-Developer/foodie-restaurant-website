import {
  Minus,
  Plus,
  Trash2,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import { getFoodText, getFoodPrice, formatPrice } from "../utils/food";

import {
  useCart,
} from "../context/CartContext";

function CartItem({ item }) {

  const { language, t } = useLanguage();
  const foodText = getFoodText(item, language);

  const {
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  return (
    <div className="cart-item">

      <img
        src={item.image}
        alt={foodText.name}
        className="cart-item-image"
      />

      <div className="cart-item-info">

        <span>
          {t("categories", item.category)}
        </span>

        <h3>
          {foodText.name}
        </h3>

        <p>
          {formatPrice(getFoodPrice(item, language), language)}
        </p>

      </div>

      <div className="quantity">

        <button
          onClick={() =>
            decreaseQuantity(item.id)
          }
        >
          <Minus size={16} />
        </button>

        <span>
          {item.quantity}
        </span>

        <button
          onClick={() =>
            increaseQuantity(item.id)
          }
        >
          <Plus size={16} />
        </button>

      </div>

      <strong className="cart-item-total">
        {formatPrice(getFoodPrice(item, language) * item.quantity, language)}
      </strong>

      <button
        className="remove-cart-btn"
        onClick={() =>
          removeFromCart(item.id)
        }
        aria-label="Remove item"
      >
        <Trash2 size={19} />
      </button>

    </div>
  );
}

export default CartItem;