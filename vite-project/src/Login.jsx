import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log("Email:", email);
    console.log("Password:", password);

    // Simple Login Validation
    if (email && password) {
      alert("Login Successful!");

      // Redirect to Home Page (App.jsx)
      navigate("/");
    } else {
      alert("Please enter Email and Password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Logo / Brand */}
        <h1 className="brand-name">🏸 Smash Stars</h1>

        {/* Welcome Text */}
        <h2>Welcome Back</h2>
        <p className="subtitle">
          Login to continue shopping your favorite badminton products
        </p>

        {/* Login Form */}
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

        {/* Divider */}
        <div className="divider">
          <span>OR</span>
        </div>

        {/* Create Account */}
        <p className="signup-text">
          New Customer?
          <Link to="/register" className="signup-link">
            {" "}Create Account
          </Link>
        </p>

        {/* Back to Home */}
        <Link to="/" className="back-home">
          ← Back to Shop
        </Link>
      </div>
    </div>
  );
}

export default Login;