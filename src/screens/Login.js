import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [credentials, setcredentials] = useState({
    email: "",
    password: "",
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setcredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handelSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/loginuser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(credentials),
      });

      const json = await response.json();

      if (!response.ok || !json.success) {
        alert(`⚠ Login Failed: ${json.message || "Invalid login details"}`);
        return;
      }

      setIsLoggedIn(true);
      alert("✔ Logged in successfully!");
      navigate("/");
    } catch (err) {
      alert("⚠ Server unreachable. Try again later.");
    }
  };

  return (
    <div
  className="d-flex justify-content-center align-items-center"
  style={{
    height: "calc(100vh - 70px)", // navbar height
    overflowY: "hidden",
    background: "linear-gradient(135deg, #fff3e0, #ffffff)",
  }}
>

      <div
        className="card border-0 shadow-lg p-4 rounded-4"
        style={{ maxWidth: "420px", width: "100%" }}
      >
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: "#ff5722" }}>
            🍽 EatEasy
          </h2>
          <p className="text-muted">
            Login to order your favourite food
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handelSubmit}>
          <div className="form-group mb-3">
            <label className="fw-semibold">Email address</label>
            <input
              type="email"
              className="form-control rounded-3"
              placeholder="Enter email"
              name="email"
              value={credentials.email}
              onChange={onChange}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label className="fw-semibold">Password</label>
            <input
              type="password"
              className="form-control rounded-3"
              placeholder="Enter password"
              name="password"
              value={credentials.password}
              onChange={onChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-100 mt-2 text-white fw-semibold rounded-3"
            style={{
              background: "linear-gradient(90deg, #ff5722, #ff8f00)",
            }}
          >
            Login
          </button>

          <div className="text-center mt-3">
            <span className="text-muted">New here?</span>
            <Link
              to="/createuser"
              className="ms-1 fw-semibold text-decoration-none"
              style={{ color: "#ff5722" }}
            >
              Create account
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
