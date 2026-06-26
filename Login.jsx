import React, { useState } from "react";

function Login({ onLogin }) {
  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError(
        "Please fill all fields"
      );
      return;
    }

    if (
      email === "admin@gmail.com" &&
      password === "1234"
    ) {
      onLogin(email);
    } else {
      setError(
        "Invalid Credentials"
      );
    }
  };

  return (
    <div className="login-container">
      <form
        className="login-form"
        onSubmit={submitHandler}
      >
        <h1 className="main-title">
          Mini Shopping Cart
        </h1>

        <h3>
          Welcome Back 👋
        </h3>

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          className="login-input"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          className="login-input"
        />

        <button
          type="submit"
          className="login-btn"
        >
          Login
        </button>

        <p className="demo">
          Demo Login:
          <br />
          admin@gmail.com
          <br />
          1234
        </p>
      </form>
    </div>
  );
}

export default Login;