import { Link } from "react-router-dom";
import "../styles.css";
function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.overlay}>
        <div style={styles.container}>
          {/* Logo + Description */}
          <div style={styles.section}>
            <h2 style={styles.logo}>Halabi Restaurant</h2>
            <p style={styles.text}>
              Authentic flavors from Aleppo. Traditional recipes, warm
              hospitality, unforgettable taste.
            </p>
          </div>

          {/* Navigation */}
          <div style={styles.section}>
            <h3 style={styles.title}>Explore</h3>
            <Link to="/menu" style={styles.link}>
              Menu
            </Link>
            <Link to="/services" style={styles.link}>
              Services
            </Link>
            <Link to="/about" style={styles.link}>
              About Us
            </Link>
            <Link to="/cart" style={styles.link}>
              Cart
            </Link>
          </div>

          {/* Contact */}
          <div style={styles.section}>
            <h3 style={styles.title}>Contact</h3>
            <p style={styles.text}>📍Frankfurt am Main, Germany</p>
            <p style={styles.text}>📞 +49 123 456 789</p>
            <p style={styles.text}>✉ info@halabirestaurant.com</p>
          </div>
        </div>

        <div style={styles.bottom}>
          © {new Date().getFullYear()} Halabi Restaurant | All Rights Reserved
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.85), rgba(0,0,0,0.95)), url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "#fff",
    marginTop: "60px",
  },
  overlay: {
    paddingTop: "50px",
  },
  container: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    padding: "20px 40px",
    gap: "40px",
  },
  section: {
    maxWidth: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  logo: {
    color: "#d4af37",
    fontFamily: "serif",
    letterSpacing: "2px",
  },
  title: {
    color: "#d4af37",
  },
  text: {
    color: "#ccc",
    lineHeight: "1.6",
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    transition: "0.3s",
  },
  bottom: {
    textAlign: "center",
    borderTop: "1px solid #333",
    padding: "20px",
    marginTop: "30px",
    fontSize: "14px",
    color: "#aaa",
  },
};

export default Footer;
