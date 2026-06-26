import React, {
useState,
useEffect,
} from "react";

function OrderSummary({
cart,
discount = 0,
setPage,
}) {
const [orderItems, setOrderItems] =
useState(cart);

const [deliveryStatus, setDeliveryStatus] =
useState("📦 Preparing Order");

useEffect(() => {
const timer1 = setTimeout(() => {
setDeliveryStatus(
"🚚 Out for Delivery"
);
}, 5000);

const timer2 = setTimeout(() => {
  setDeliveryStatus(
    "✅ Delivered Successfully"
  );
}, 10000);

return () => {
  clearTimeout(timer1);
  clearTimeout(timer2);
};


}, []);

const cancelItem = (id) => {
const updated = orderItems.map(
(item) => {
if (item.id === id) {
return {
...item,
status: "cancelled",
};
}
return item;
}
);


setOrderItems(updated);


};

const returnItem = (id) => {
const updated = orderItems.map(
(item) => {
if (item.id === id) {
return {
...item,
status: "returned",
};
}
return item;
}
);


setOrderItems(updated);


};

const activeItems =
orderItems.filter(
(item) =>
item.status !== "cancelled" &&
item.status !== "returned"
);

const subtotal =
activeItems.reduce(
(total, item) =>
total +
item.price * item.quantity,
0
);

const discountAmount =
(subtotal * discount) / 100;

const finalAmount =
subtotal - discountAmount;

const deliveryDate = new Date();

deliveryDate.setDate(
deliveryDate.getDate() + 5
);

return ( <div className="summary-page"> <div className="summary-card">

    <h1>
      🎉 Order Successful
    </h1>

    <h3>
      🚚 Delivery Date:
      {" "}
      {deliveryDate.toDateString()}
    </h3>

    <h3 className="success">
      Payment Completed Successfully ✅
    </h3>

    <h2>
      {deliveryStatus}
    </h2>

    {orderItems.length === 0 ? (
      <p>
        No items in order
      </p>
    ) : (
      orderItems.map((item) => (
        <div
          key={item.id}
          className="summary-item"
        >
          <img
            src={item.image}
            alt={item.title}
            className="summary-image"
          />

          <div>
            <h4>
              {item.title}
            </h4>

            <p>
              Quantity:
              {" "}
              {item.quantity}
            </p>

            <p>
              Price: $
              {item.price}
            </p>

            {item.status ===
            "cancelled" ? (
              <p
                style={{
                  color: "red",
                  fontWeight:
                    "bold",
                }}
              >
                ❌ Cancelled
              </p>
            ) : item.status ===
              "returned" ? (
              <p
                style={{
                  color: "green",
                  fontWeight:
                    "bold",
                }}
              >
                💰 Refund Processed
              </p>
            ) : deliveryStatus ===
              "✅ Delivered Successfully" ? (
              <button
                className="cancel-btn"
                onClick={() =>
                  returnItem(
                    item.id
                  )
                }
              >
                Return Item
              </button>
            ) : (
              <button
                className="cancel-btn"
                onClick={() =>
                  cancelItem(
                    item.id
                  )
                }
              >
                Cancel Item
              </button>
            )}
          </div>
        </div>
      ))
    )}

    <hr />

    <h3>
      Subtotal: $
      {subtotal.toFixed(2)}
    </h3>

    <h3>
      Discount:
      {" "}
      {discount}%
    </h3>

    <h2>
      Final Amount: $
      {finalAmount.toFixed(2)}
    </h2>

    <button
      className="home-btn"
      onClick={() =>
        setPage(
          "products"
        )
      }
    >
      🏠 Continue Shopping
    </button>

  </div>
</div>

);
}

export default OrderSummary;
