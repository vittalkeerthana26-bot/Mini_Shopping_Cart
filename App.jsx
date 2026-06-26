import React, { useState } from "react";
import Login from "./Login";
import ShoppingPage from "./ShoppingPage";
import Cart from "./Cart";
import CouponPage from "./CouponPage";
import PaymentPage from "./PaymentPage";
import OrderSummary from "./OrderSummary";
import Navbar from "./Navbar";

function App() {
  const [user, setUser] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const [page, setPage] = useState("products");

  const [cart, setCart] = useState([]);

  const [orderItems, setOrderItems] = useState([]);

  const [discount, setDiscount] = useState(0);

  const [orderStatus, setOrderStatus] =
    useState("processing");

  const login = (email) => {
    setUser(email);
    setLoggedIn(true);
  };

  const logout = () => {
    setLoggedIn(false);
    setUser("");
    setCart([]);
    setOrderItems([]);
    setPage("products");
  };

  if (!loggedIn) {
    return <Login onLogin={login} />;
  }

  return (
    <>
      {page !== "payment" &&
        page !== "summary" && (
          <Navbar
            user={user}
            cartCount={cart.length}
            setPage={setPage}
            logout={logout}
          />
        )}

      {page === "products" && (
        <ShoppingPage cart={cart} setCart={setCart} />
      )}

      {page === "cart" && (
        <Cart
          cart={cart}
          setCart={setCart}
          setPage={setPage}
          discount={discount}
        />
      )}

      {page === "coupon" && (
        <CouponPage
        cart={cart}
          setPage={setPage}
          setDiscount={setDiscount}
        />
      )}

      {page === "payment" && (
        <PaymentPage
          setPage={setPage}
          cart={cart}
          setCart={setCart}
          setOrderItems={setOrderItems}
          setOrderStatus={setOrderStatus}
          discount={discount}
        />
      )}

      {page === "summary" && (
        <OrderSummary
          cart={orderItems}
          discount={discount}
          setPage={setPage}
          orderStatus={orderStatus}
          setOrderStatus={setOrderStatus}
        />
      )}
    </>
  );
}

export default App;