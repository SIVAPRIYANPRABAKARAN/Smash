import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const mobile = e.target.mobile.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    // Check Password Match
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Name:", name);
    console.log("Mobile:", mobile);
    console.log("Email:", email);
    console.log("Password:", password);

    alert("Account Created Successfully!");

    // Redirect to Login Page
    navigate("/login");
  };

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Brand Name */}
        <h1 className="brand-name">Smash Stars</h1>

        {/* Heading */}
        <h2>Create Account</h2>

        <p className="subtitle">
          Join Smash Stars and start shopping
        </p>

        {/* Register Form */}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
          />

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            pattern="[0-9]{10}"
            maxLength="10"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            required
          />

          <button type="submit" className="login-btn">
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="signup-text">
          Already have an account?{" "}
          <Link to="/login" className="signup-link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;