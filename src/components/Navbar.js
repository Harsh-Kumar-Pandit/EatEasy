import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="navbar-outer">
    <nav className="navbar navbar-expand-lg fixed-top shadow-sm navbar-fade">


        <div className="navbar-content d-flex align-items-center justify-content-between w-100">


          {/* Brand */}
          <Link
            className="navbar-brand text-white fw-bold"
            to="/"
            style={{ fontSize: "1.6rem" }}
          >
            EatEasy
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">

            {/* Left Menu */}
            <ul className="navbar-nav me-auto align-items-lg-center">
              <li className="nav-item">
                <Link className="nav-link text-white fw-semibold px-3" to="/"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
>
                  Home
                </Link>
              </li>

              {/* LOGIC UNCHANGED */}
              {(localStorage.getItem("token")) ? (
                <li className="nav-item">
                  <Link className="nav-link text-white fw-semibold px-3" to="/">
                    My Orders
                  </Link>
                </li>
              ) : ""}
            </ul>

            {/* Right Buttons */}
            <div className="d-flex align-items-center gap-2">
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
                  fontSize: "0.9rem"
                }}
              >
                Sign Up
              </Link>
            </div>

          </div>
        </div>
      </nav>
    </div>
  );
}
