import { Link } from "react-router-dom";
import "./footer.css";

function Footer() {
  return (
    <footer>
      <div className="container">
        {/* Logo + Description */}
        <div className="section">
          <h2 className="logo">Halabi Restaurant</h2>
          <p className="text">
            Authentic flavors from Aleppo. Traditional recipes, warm
            hospitality, unforgettable taste.
          </p>
        </div>

        {/* Navigation */}
        <div className="section">
          <h3 className="title">Explore</h3>
          <Link to="/menu" className="link">
            Menu
          </Link>
          <Link to="/services" className="link">
            Services
          </Link>
          <Link to="/about" className="link">
            About Us
          </Link>
          <Link to="/cart" className="link">
            Cart
          </Link>
        </div>

        {/* Contact */}
        <div className="section">
          <h3 className="title">Contact</h3>
          <p className="text">📍Frankfurt am Main, Germany</p>
          <p className="text">📞 +49 123 456 789</p>
          <p className="text">✉ info@halabirestaurant.com</p>
        </div>
      </div>

      <div className="bottom">
        © {new Date().getFullYear()} Halabi Restaurant | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;
