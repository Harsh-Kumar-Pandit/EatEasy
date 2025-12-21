import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../ContextReducer";

export default function Navbar({ isLoggedIn }) {
  const cart = useCart();
  return (
    <div className="navbar-outer">
      <nav className="navbar navbar-expand-lg fixed-top shadow-sm navbar-fade">
        <div className="container-fluid navbar-content">
          {/* Brand */}
          <Link
            className="navbar-brand text-white fw-bold"
            to="/"
            style={{
              fontSize: "1.6rem",
              textShadow: `
      0 0 4px rgba(255,0,0,0.6),
      0 0 8px rgba(255,0,0,0.4)
    `,
            }}
          >
            EatEasy
          </Link>

          {/* Hamburger */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* COLLAPSIBLE CONTENT */}
          <div
            className="collapse navbar-collapse mobile-menu"
            id="navbarSupportedContent"
          >
            {/* Left Menu */}
            <ul className="navbar-nav me-auto align-items-lg-center">
              <li className="nav-item">
                <Link
                  className="nav-link text-white fw-semibold px-3"
                  to="/"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  Home
                </Link>
              </li>

              {/* ✅ CORRECT LOGIN CHECK */}
              {isLoggedIn && (
                <>
                  <li className="nav-item">
                    <Link
                      className="nav-link text-white fw-semibold px-3"
                      to="/orders"
                    >
                      My Orders
                    </Link>
                  </li>

                  <li className="nav-item">
                    <Link
                      className="nav-link text-white fw-semibold px-3"
                      to="/cart"
                    >
                      🛒 My Cart{" "}
                      {cart.length > 0 && (
      <span className="badge bg-danger rounded-pill">
        {cart.reduce((sum, item) => sum + item.qty, 0)} 
                      </span>
                      )}
                    </Link>
                  </li>
                </>
              )}
            </ul>

            {/* Right Buttons */}
            <div className="d-flex flex-column flex-lg-row gap-2">
              {!isLoggedIn ? (
                <>
                  <Link
                    to="/login"
                    className="btn btn-light fw-semibold px-3 py-1"
                    style={{ fontSize: "0.9rem" }}
                  >
                    Login
                  </Link>

                  <Link
                    to="/createuser"
                    className="btn fw-semibold px-3 py-1 text-white"
                    style={{
                      backgroundColor: "#d84315",
                      fontSize: "0.9rem",
                    }}
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <button
                  className="btn btn-light fw-semibold px-3 py-1"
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
    </div>
  );
}
