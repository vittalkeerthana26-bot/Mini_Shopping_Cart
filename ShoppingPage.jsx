import React, {
  useEffect,
  useState,
} from "react";

import ProductCard from "./ProductCard";
import UserDetails from "./UserDetails";
import Comments from "./Comments";

function ShoppingPage({
  cart,
  setCart,
}) {
  const [products, setProducts] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [error, setError] =
    useState("");

  // Promise Chaining API Integration

  useEffect(() => {
    fetch(
      "https://fakestoreapi.com/products"
    )
      .then((response) =>
        response.json()
      )
      .then((data) =>
        setProducts(data)
      )
      .catch(() =>
        setError(
          "Unable to load products"
        )
      );
  }, []);

  const addToCart = (product) => {
    const existingItem =
      cart.find(
        (item) =>
          item.id === product.id
      );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  const filteredProducts =
    products.filter((product) =>
      product.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  return (
    <div className="container">

      <div className="offer-banner">
        🎉 FLAT 10% OFF
        USE COUPON:
        SAVE10
      </div>

      <input
        type="text"
        placeholder="Search Products..."
        className="search-box"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <div className="product-grid">
        {filteredProducts.map(
          (product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={
                addToCart
              }
            />
          )
        )}
      </div>

      <UserDetails />

      <Comments />
    </div>
  );
}

export default ShoppingPage;