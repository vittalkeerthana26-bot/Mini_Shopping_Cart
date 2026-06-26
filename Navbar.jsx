import React from "react";

function Navbar({
  user,
  cartCount,
  setPage,
  logout,
}) {
  return (
    <div className="navbar">
      <h2 className="logo">
        🛒 Mini Shopping Cart
      </h2>

      <div>
        <span className="welcome-user">
          Welcome {user}
        </span>

        <button
          className="nav-btn"
          onClick={() =>
            setPage(
              "products"
            )
          }
        >
          Products
        </button>

        <button
          className="nav-btn"
          onClick={() =>
            setPage("cart")
          }
        >
          Cart ({cartCount})
        </button>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;