export const getFoodText = (food, language) => {
  if (language === "de") {
    return {
      name: food.nameDe || food.name,
      description: food.descriptionDe || food.description,
    };
  }

  return {
    name: food.name,
    description: food.description,
  };
};

export const getFoodPrice = (food, language) => {
  if (language === "de") {
    return Number(food.priceDe ?? food.price * 0.055);
  }

  return Number(food.price);
};

export const formatPrice = (price, language) => {
  const value = Number(price) || 0;

  if (language === "de") {
    return `${value.toFixed(2)} €`;
  }

  return `${value.toFixed(2)} EGP`;
};
