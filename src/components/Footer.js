import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer-modern text-light">

      {/* Social Strip */}
      <section className="footer-social d-flex justify-content-between align-items-center px-4 py-3">
        <span className="fw-semibold">
          Connect with EatEasy on social platforms
        </span>

        <div className="footer-icons">
          <Link to="#" className="social-icon"><i className="fab fa-facebook-f"></i></Link>
          <Link to="#" className="social-icon"><i className="fab fa-instagram"></i></Link>
          <Link to="#" className="social-icon"><i className="fab fa-twitter"></i></Link>
          <Link to="#" className="social-icon"><i className="fab fa-youtube"></i></Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-5">
        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">EatEasy</h5>
            <p className="footer-text">
              Delicious meals delivered fast and fresh at your doorstep.
              Your hunger partner 24×7.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Useful Links</h5>
            <ul className="footer-links">
              <li><Link to="/orders">Your Orders</Link></li>
              <li><Link to="/offers">Offers</Link></li>
              <li><Link to="/partner">Become a Partner</Link></li>
              <li><Link to="/help">Help & Support</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5 className="footer-title">Contact Us</h5>
            <p><i className="fas fa-map-marker-alt me-2"></i> Mumbai, India</p>
            <p><i className="fas fa-envelope me-2"></i> support@devfood.com</p>
            <p><i className="fas fa-phone me-2"></i> +91 98765 43210</p>
          </div>

        </div>
      </section>

      {/* Bottom */}
      <div className="footer-bottom text-center py-3">
        © 2024 <span className="fw-bold">EatEasy</span> — All Rights Reserved
      </div>

    </footer>
  );
}
