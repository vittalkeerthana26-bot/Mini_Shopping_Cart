import React, { useState } from "react";

function PaymentPage({
  setPage,
  cart,
  setCart,
  setOrderItems,
  setOrderStatus,
  discount = 0,
}) {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [name, setName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const subtotal = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const discountAmount =
    (subtotal * discount) / 100;

  const finalAmount =
    subtotal - discountAmount;

  const handlePayment = () => {
    if (paymentMethod === "card") {
      if (!name || !cardNumber || !expiry || !cvv) {
        alert("Please fill all card details");
        return;
      }
    } else if (paymentMethod === "cod") {
      if (!address || !phone) {
        alert("Please fill delivery address and phone number");
        return;
      }
    }

    alert("Payment Successful 🎉");

    setOrderStatus("processing");
    setOrderItems(cart);
    setCart([]);
    setPage("summary");
  };

  return (
    <div className="payment-page">
      <div className="payment-card">
        <h1>Payment Details</h1>

        <div className="payment-method-section">
          <h3>Select Payment Method</h3>
          <div className="payment-options">
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="option-label">Credit/Debit Card</span>
            </label>
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="option-label">Cash on Delivery</span>
            </label>
          </div>
        </div>

        {paymentMethod === "card" && (
          <div className="card-details">
            <h3>Card Details</h3>
            <input
              type="text"
              placeholder="Card Holder Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Card Number (16 digits)"
              value={cardNumber}
              maxLength={16}
              onChange={(e) => setCardNumber(e.target.value)}
            />

            <div className="card-row">
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                maxLength={4}
                onChange={(e) => setExpiry(e.target.value)}
              />
              <input
                type="text"
                placeholder="CVV"
                value={cvv}
                maxLength={3}
                onChange={(e) =>
                  setCvv(e.target.value)
                }
              />
            </div>
          </div>
        )}

        {paymentMethod === "cod" && (
          <div className="cod-details">
            <h3>Delivery Details</h3>
            <input
              type="text"
              placeholder="Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              maxLength={10}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
        )}

        <div className="payment-summary">
          <div className="summary-row">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          {discount > 0 && (
            <div className="summary-row discount-row">
              <span>Discount ({discount}%):</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="summary-row total-row">
            <span>Total Amount:</span>
            <span>${finalAmount.toFixed(2)}</span>
          </div>
        </div>

        <button
          className="pay-btn"
          onClick={handlePayment}
        >
          {paymentMethod === "cod" ? "Place Order" : "Pay Now"}
        </button>
      </div>
    </div>
  );
}

export default PaymentPage;