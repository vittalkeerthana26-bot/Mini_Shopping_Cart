import React, {
  useState,
} from "react";

function ProductCard({
  product,
  addToCart,
}) {
  const {
    title,
    image,
    category,
    price,
    rating,
  } = product;

  const [added, setAdded] =
    useState(false);

  const handleAddToCart = () => {
    addToCart(product);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 500);
  };

  return (
    <div className="product-card">

      <img
        src={image}
        alt={title}
        className="product-image"
      />

      <h3 className="product-title">
        {title}
      </h3>

      <p className="product-category">
        {category}
      </p>

      <p className="product-price">
        ${price}
      </p>

      <p className="rating">
        ⭐ {rating.rate}
      </p>

      <button
        className={`cart-btn ${
          added
            ? "added-animation"
            : ""
        }`}
        onClick={
          handleAddToCart
        }
      >
        Add To Cart
      </button>

    </div>
  );
}

export default ProductCard;