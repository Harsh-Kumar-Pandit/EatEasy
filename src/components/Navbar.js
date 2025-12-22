import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../ContextReducer";

export default function Navbar({ isLoggedIn }) {
  const cart = useCart();

  return (
    <nav className="navbar navbar-expand-lg fixed-top navbar-modern">
      <div className="container-fluid px-4">

        {/* Brand */}
        <Link className="navbar-brand brand-modern" to="/">
          EatEasy
        </Link>

        {/* Hamburger */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          {/* Left Links */}
          <ul className="navbar-nav me-auto gap-lg-3 align-items-lg-center">
            <li className="nav-item">
              <Link className="nav-link nav-link-modern" to="/">
                Home
              </Link>
            </li>

            {isLoggedIn && (
              <>
                <li className="nav-item">
                  <Link className="nav-link nav-link-modern" to="/orders">
                    My Orders
                  </Link>
                </li>

                <li className="nav-item position-relative">
                  <Link className="nav-link nav-link-modern d-flex align-items-center gap-1" to="/cart">
                    🛒 Cart
                    {cart.length > 0 && (
                      <span className="cart-badge">
                        {cart.reduce((sum, item) => sum + item.qty, 0)}
                      </span>
                    )}
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Right Buttons */}
          <div className="d-flex gap-2">
            {!isLoggedIn ? (
              <>
                <Link to="/login" className="btn btn-outline-light btn-sm px-3">
                  Login
                </Link>
                <Link to="/createuser" className="btn btn-warning btn-sm px-3 fw-semibold">
                  Sign Up
                </Link>
              </>
            ) : (
              <button
                className="btn btn-light btn-sm px-3 fw-semibold"
                onClick={async () => {
                  await fetch("http://localhost:5000/api/logout", {
                    method: "POST",
                    credentials: "include",
                  });
                  window.location.reload();
                }}
              >
                Logout
              </button>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}
