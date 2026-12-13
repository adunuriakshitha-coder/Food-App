
import React from "react";
import { BrowserRouter, Link, Route, Routes, Navigate } from "react-router-dom";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Cart from "./Cart";

import { useSelector } from "react-redux";
import "./App.css";

function App() {

  const cartItems = useSelector(globalState => globalState.cart);

  return (
    <BrowserRouter>

      <div className="app-container">

        {/* Navigation Bar */}
        <nav className="navbar">

          {/* Company Logo */}
          <div className="company-logo">
            <h1>zomato<span>.</span></h1>
            <p>FOOD DELIVERY</p>
          </div>

          {/* Menu Items */}
          <div className="nav-menu">

            <Link to="/home" className="nav-link">
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </Link>

            <Link to="/veg" className="nav-link">
              <span className="nav-icon">🥗</span>
              <span>Veg</span>
            </Link>

            <Link to="/nonveg" className="nav-link">
              <span className="nav-icon">🍗</span>
              <span>Non-Veg</span>
            </Link>

            <Link to="/aboutus" className="nav-link">
              <span className="nav-icon">ℹ️</span>
              <span>About Us</span>
            </Link>

            <Link to="/cart" className="nav-link">
              <span className="nav-icon">🛒</span>
              <span>Cart</span>
              <span className="cart-count">{cartItems.length}</span>
            </Link>

          </div>
        </nav>

        {/* Page Content */}
        <main className="main-content">

          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/veg" element={<Veg />} />
            <Route path="/nonveg" element={<NonVeg />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;
