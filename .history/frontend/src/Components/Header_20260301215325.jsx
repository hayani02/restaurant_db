import { Link, useNavigate } from "react-router-dom";
import "./header.css";

function Header() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/menu" className="logo">
          Halabi Restaurant
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/menu">Menu</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About</Link>
        <Link to="/cart">Cart</Link>

        {user ? (
          <>
            {user.role === "admin" && <Link to="/admin">Admin</Link>}
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Header;
