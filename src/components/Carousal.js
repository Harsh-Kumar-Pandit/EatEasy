import React, { useEffect, useRef, useState } from "react";
import "../App.css";

export default function Carousal({ search, setSearch }) {
  const images = [
    "https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg",
    "https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg",
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
  ];

  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  // Start / Restart timer
  const startTimer = () => {
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
  };

  // On mount
  useEffect(() => {
    startTimer();
    return () => clearInterval(intervalRef.current);
  }, []);

  const prevImage = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
    startTimer(); // 🔁 reset timer
  };

  const nextImage = () => {
    setIndex((prev) => (prev + 1) % images.length);
    startTimer(); // 🔁 reset timer
  };

  return (
    <div className="hero-wrapper" style={{ paddingTop: 100 }}>

      <div className="hero-container">

        {/* Image */}
        <img src={images[index]} className="hero-img" alt="food" />

        {/* Arrows */}
        <button className="hero-arrow left" onClick={prevImage}>
          ‹
        </button>
        <button className="hero-arrow right" onClick={nextImage}>
          ›
        </button>

        {/* Overlay */}
        <div className="hero-caption text-start">
          <h1 className="fw-bold">
            Order your <br /> favourite food here
          </h1>

          <p className="hero-text">
            Choose from a wide range of delicious meals crafted with love.
            Fresh, fast, and delivered right to your doorstep.
          </p>

          {/* Search */}
          <form className="d-flex hero-search" onSubmit={handleSubmit}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search food category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              className="btn text-white fw-semibold"
              style={{ backgroundColor: "#ff3d00" }}
              type="submit"
            >
              Search
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
