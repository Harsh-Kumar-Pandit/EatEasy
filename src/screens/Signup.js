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
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card shadow-lg p-4"
        style={{ maxWidth: "450px", width: "100%" }}
      >
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-success">🍕 EatEasy</h2>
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
              className="form-control"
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
              className="form-control"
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
              className="form-control"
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
              className="form-control"
              placeholder="Enter delivery address"
              name="geolocation"
              value={credentials.geolocation}
              onChange={onChange}
              required
            />
          </div>

          {/* Buttons */}
          <button type="submit" className="btn btn-success w-100 mt-2">
            Create Account
          </button>

          <div className="text-center mt-3">
            <span className="text-muted">Already have an account?</span>
            <Link
              to="/login"
              className="btn btn-link text-danger fw-semibold"
            >
              Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
