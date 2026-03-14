import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Halabi Restaurant</h3>
          <p>
            A refined culinary journey inspired by the authentic flavors of
            Aleppo.
          </p>
        </div>

        <div className="footer-section">
          <h4>Explore</h4>
          <Link to="/menu" className="footer-link">
            Menu
          </Link>
          <Link to="/services" className="footer-link">
            Services
          </Link>
          <Link to="/about" className="footer-link">
            Our Story
          </Link>
          <Link to="/cart" className="footer-link">
            Reservations
          </Link>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@halabirestaurant.com</p>
          <p>Phone: +49 123 456 789</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Halabi Restaurant — Crafted with
        Excellence.
      </div>
    </footer>
  );
}

export default Footer;
