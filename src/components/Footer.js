import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      className="text-center text-lg-start text-light"
      style={{ backgroundColor: "#1e1e1e" }}
    >

      {/* Social Media Strip */}
      <section
        className="d-flex justify-content-between p-4"
        style={{
          background: "linear-gradient(90deg, #ff5722, #ff8f00)"
        }}
      >
        <div className="me-4">
          <span>Connect with EatEasy on social platforms:</span>
        </div>

        <div>
          <Link to="#" className="text-light me-4">
            <i className="fab fa-facebook-f"></i>
          </Link>
          <Link to="#" className="text-light me-4">
            <i className="fab fa-instagram"></i>
          </Link>
          <Link to="#" className="text-light me-4">
            <i className="fab fa-twitter"></i>
          </Link>
          <Link to="#" className="text-light me-4">
            <i className="fab fa-youtube"></i>
          </Link>
        </div>
      </section>

      {/* Main Footer Content */}
      <section className="container text-center text-md-start mt-4">
        <div className="row mt-3">

          {/* Brand Info */}
          <div className="col-md-4 col-lg-4 col-xl-3 mb-4">
            <h6 className="text-uppercase fw-bold">
              <Link to="/createuser" className="text-light me-4">
            EatEasy
          </Link></h6>
            <hr
              className="mb-3 mt-0 d-inline-block mx-auto"
              style={{
                width: "50px",
                backgroundColor: "#ff8f00",
                height: "2px"
              }}
            />
            <p>
              Delicious meals delivered fast and fresh at your doorstep.
              Your hunger partner 24×7.
            </p>
          </div>

          {/* Useful Links */}
          <div className="col-md-3 col-lg-2 col-xl-2 mb-4">
            <h6 className="text-uppercase fw-bold">Useful Links</h6>
            <hr
              className="mb-3 mt-0 d-inline-block mx-auto"
              style={{
                width: "50px",
                backgroundColor: "#ff8f00",
                height: "2px"
              }}
            />
            <p><Link to="/orders" className="text-light">Your Orders</Link></p>
            <p><Link to="/offers" className="text-light">Offers</Link></p>
            <p><Link to="/partner" className="text-light">Become a Partner</Link></p>
            <p><Link to="/help" className="text-light">Help & Support</Link></p>
          </div>

          {/* Contact */}
          <div className="col-md-4 col-lg-3 col-xl-3 mb-md-0 mb-4">
            <h6 className="text-uppercase fw-bold">Contact Us</h6>
            <hr
              className="mb-3 mt-0 d-inline-block mx-auto"
              style={{
                width: "50px",
                backgroundColor: "#ff8f00",
                height: "2px"
              }}
            />
            <p><i className="fas fa-map-marker-alt me-2"></i> Mumbai, India</p>
            <p><i className="fas fa-envelope me-2"></i> support@devfood.com</p>
            <p><i className="fas fa-phone me-2"></i> +91 98765 43210</p>
          </div>

        </div>
      </section>

      {/* Copyright */}
      <div
        className="text-center p-3"
        style={{ backgroundColor: "#141414" }}
      >
        © 2024 EatEasy — All Rights Reserved
      </div>

    </footer>
  );
}
