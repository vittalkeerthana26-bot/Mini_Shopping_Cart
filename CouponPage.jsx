import React, {
  useState,
} from "react";

function CouponPage({
  setPage,
  setDiscount,
  cart = [],
}) {
  const [message, setMessage] =
    useState("");
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const coupons = [
    {
      code: "SAVE10",
      discount: 10,
      minAmount: 100,
      description: "10% OFF on orders above $100",
    },
    {
      code: "SAVE20",
      discount: 20,
      minAmount: 1000,
      description: "20% OFF on orders above $1000",
    },
  ];

  const availableCoupons = coupons.filter(
    (coupon) => subtotal >= coupon.minAmount
  );

  const applyCoupon = (discount) => {
    setDiscount(discount);
    setSelectedCoupon(discount);
    setMessage("Coupon Applied Successfully!");
  };

  const skipCoupon = () => {
    setDiscount(0);
    setSelectedCoupon(null);
    setMessage("");
  };

  return (
    <div className="coupon-page">
      <div className="coupon-card">
        <h1>Apply Coupon</h1>

        <div className="cart-value-info">
          <p>Your Cart Value: <strong>${subtotal.toFixed(2)}</strong></p>
        </div>

        {availableCoupons.length > 0 ? (
          <div className="available-offers">
            <h3>Available Offers</h3>
            <div className="coupon-buttons-container">
              {availableCoupons.map((coupon) => (
                <button
                  key={coupon.code}
                  className={`coupon-button ${
                    selectedCoupon === coupon.discount ? "active" : ""
                  }`}
                  onClick={() => applyCoupon(coupon.discount)}
                >
                  <div className="coupon-code">{coupon.code}</div>
                  <div className="coupon-discount">{coupon.discount}% OFF</div>
                  <div className="coupon-desc">{coupon.description}</div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="no-offers">
            <p className="no-offers-title">
              <span className="no-offers-icon" aria-hidden="true">x</span>
              No coupons available for your cart value
            </p>
            <p className="hint">Your cart: ${subtotal.toFixed(2)}</p>
            <p className="hint">Add more items to unlock discounts!</p>
          </div>
        )}

        {message && (
          <p className="success-message">{message}</p>
        )}

        <div className="coupon-actions">
          {selectedCoupon && (
            <button
              className="remove-coupon-btn"
              onClick={skipCoupon}
            >
              Remove Coupon
            </button>
          )}

          <button
            className="continue-btn"
            onClick={() => setPage("payment")}
          >
            Continue To Payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default CouponPage;
