import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Halabi Restaurant</h3>
          <p>Authentic taste from Aleppo ❤️</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <a href="/menu" className="footer-link">
            Menu
          </a>
          <a href="/services" className="footer-link">
            Services
          </a>
          <a href="/about" className="footer-link">
            About
          </a>
          <a href="/cart" className="footer-link">
            Cart
          </a>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@halabirestaurant.com</p>
          <p>Phone: +49 123 456 789</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Halabi Restaurant. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
