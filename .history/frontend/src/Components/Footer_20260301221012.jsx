import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.section}>
          <h3>Halabi Restaurant</h3>
          <p>Authentic taste from Aleppo ❤️</p>
        </div>

        <div style={styles.section}>
          <h4>Quick Links</h4>
          <Link to="/menu" style={styles.link}>
            Menu
          </Link>
          <Link to="/services" style={styles.link}>
            Services
          </Link>
          <Link to="/about" style={styles.link}>
            About
          </Link>
          <Link to="/cart" style={styles.link}>
            Cart
          </Link>
        </div>

        <div style={styles.section}>
          <h4>Contact</h4>
          <p>Email: info@halabirestaurant.com</p>
          <p>Phone: +49 123 456 789</p>
        </div>
      </div>

      <div style={styles.bottom}>
        © {new Date().getFullYear()} Halabi Restaurant. All rights reserved.
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#111",
    color: "#fff",
    marginTop: "50px",
    paddingTop: "30px",
  },
  container: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    padding: "20px",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "20px",
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
  },
  bottom: {
    textAlign: "center",
    borderTop: "1px solid #333",
    padding: "15px",
    marginTop: "10px",
    fontSize: "14px",
    color: "#aaa",
  },
};

export default Footer;
