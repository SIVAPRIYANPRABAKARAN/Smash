import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log("Email:", email);
    console.log("Password:", password);

    alert("Login Successful!");

    // Redirect to Home Page
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1 className="brand-name">Smash Stars</h1>

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Login to continue shopping
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            required
          />

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="signup-text">
          New Customer?{" "}
          <Link to="/register" className="signup-link">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;