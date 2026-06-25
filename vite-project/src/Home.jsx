import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">Smash Stars</h1>

        <input
          type="text"
          placeholder="Search Products..."
          className="search"
        />

        <div className="nav-buttons">
          <button onClick={() => navigate("/login")}>
            Login
          </button>

          <button>Cart 🛒</button>
        </div>
      </nav>

      {/* Remaining Home Page Code Here */}
    </div>
  );
}

export default Home;