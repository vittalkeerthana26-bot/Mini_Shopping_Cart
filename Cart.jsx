import React from "react";

function Cart({
  cart,
  setCart,
  setPage,
  discount,
}) {
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id &&
        item.quantity > 1
          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCart(
      cart.filter(
        (item) => item.id !== id
      )
    );
  };

  const subtotal = cart.reduce(
    (total, item) =>
      total +
      item.price *
        item.quantity,
    0
  );

  const discountAmount =
    (subtotal * discount) / 100;

  const finalAmount =
    subtotal - discountAmount;

  return (
    <div className="cart-container">
      <h1 className="cart-heading">
        Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <h3>
          No Products Added
        </h3>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="cart-item"
            >
              <img
                src={item.image}
                alt={item.title}
                className="cart-image"
              />

              <div>
                <h3>
                  {item.title}
                </h3>

                <p>
                  $
                  {item.price}
                </p>

                <div>
                  <button
                    className="qty-btn"
                    onClick={() =>
                      decreaseQty(
                        item.id
                      )
                    }
                  >
                    -
                  </button>

                  <span>
                    {
                      item.quantity
                    }
                  </span>

                  <button
                    className="qty-btn"
                    onClick={() =>
                      increaseQty(
                        item.id
                      )
                    }
                  >
                    +
                  </button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    removeItem(
                      item.id
                    )
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="bill-box">
            <h3>
              Subtotal :
              $
              {subtotal.toFixed(
                2
              )}
            </h3>

            <h3>
              Discount :
              {discount}%
            </h3>

            <h2>
              Total :
              $
              {finalAmount.toFixed(
                2
              )}
            </h2>

            <button
              className="coupon-btn"
              onClick={() =>
                setPage(
                  "coupon"
                )
              }
            >
              Apply Coupon
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;