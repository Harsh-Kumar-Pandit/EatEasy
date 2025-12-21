import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    geolocation: ""
  });

  const onChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:5000/api/createuser", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
        location: credentials.geolocation
      }),
    });

    const json = await response.json();

    if (!json.success) {
      alert(`⚠ ${json.message || "Invalid credentials"}`);
      return;
    }

    alert("✔ Account Created Successfully!");
    navigate("/login");
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center pt-4"
      style={{
        height: "100vh", // navbar height
        overflowY: "hidden",
        background: "linear-gradient(135deg, #fff3e0, #ffffff)",
      }}
    >
      <div
        className="card border-0 shadow-lg rounded-4 p-4"
        style={{ maxWidth: "450px", width: "100%" }}
      >
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: "#ff5722" }}>
            🍕 EatEasy
          </h2>
          <p className="text-muted">
            Create your account & start ordering delicious food
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label className="fw-semibold">Full Name</label>
            <input
              type="text"
              className="form-control rounded-3"
              placeholder="Enter your name"
              name="name"
              value={credentials.name}
              onChange={onChange}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label className="fw-semibold">Email Address</label>
            <input
              type="email"
              className="form-control rounded-3"
              placeholder="Enter your email"
              name="email"
              value={credentials.email}
              onChange={onChange}
              required
            />
            <small className="text-muted">
              We'll never share your email.
            </small>
          </div>

          <div className="form-group mb-3">
            <label className="fw-semibold">Password</label>
            <input
              type="password"
              className="form-control rounded-3"
              placeholder="Create a password"
              name="password"
              value={credentials.password}
              onChange={onChange}
              required
            />
          </div>

          <div className="form-group mb-3">
            <label className="fw-semibold">Delivery Address</label>
            <input
              type="text"
              className="form-control rounded-3"
              placeholder="Enter delivery address"
              name="geolocation"
              value={credentials.geolocation}
              onChange={onChange}
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="btn w-100 mt-2 text-white fw-semibold rounded-3"
            style={{
              background: "linear-gradient(90deg, #ff5722, #ff8f00)",
            }}
          >
            Create Account
          </button>

          <div className="text-center mt-3">
            <span className="text-muted">Already have an account?</span>
            <Link
              to="/login"
              className="ms-1 fw-semibold text-decoration-none"
              style={{ color: "#ff5722" }}
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
