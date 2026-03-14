import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Menu.css";

function Menu() {
  const [products, setProducts] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    apiRequest({ endpoint: "/products" })
      .then((data) => {
        console.log("Products:", data); // مهم للتأكد
        setProducts(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.type === activeFilter);

  return (
    <div className="menu-container">
      <h2 className="menu-title">Our Menu</h2>

      {/* Category Cards */}
      {activeFilter === "all" ? (
        <div className="category-cards">
          <div
            className="category-card"
            style={{ backgroundImage: "url('/images/main.png')" }}
            onClick={() => setActiveFilter("main")}
          >
            <div className="overlay">Main Dishes</div>
          </div>

          <div
            className="category-card"
            style={{ backgroundImage: "url('/images/appetizer.png')" }}
            onClick={() => setActiveFilter("appetizer")}
          >
            <div className="overlay">Appetizers</div>
          </div>

          <div
            className="category-card"
            style={{ backgroundImage: "url('/images/drink.png')" }}
            onClick={() => setActiveFilter("drink")}
          >
            <div className="overlay">Drinks</div>
          </div>
        </div>
      ) : (
        <>
          <button className="back-btn" onClick={() => setActiveFilter("all")}>
            ← Back
          </button>

          <div className="menu-grid">
            {filteredProducts.map((p) => (
              <div key={p.id} className="menu-card">
                <img
                  src={`/images/${p.image}`}
                  alt={p.name}
                  className="menu-image"
                  onError={(e) => (e.target.src = "/images/no-image.png")}
                />
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <p className="price">{p.price} €</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Menu;
