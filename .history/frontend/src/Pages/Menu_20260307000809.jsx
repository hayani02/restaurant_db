import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Menu.css";

function Menu() {
  const [products, setProducts] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    apiRequest({ endpoint: "/products" }).then(setProducts);
  }, []);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  const availableProducts =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.type === activeFilter);

  const getImageSrc = (image) => {
    if (!image) return "";
    return image.startsWith("http") ? image : `/images/${image}`;
  };

  return (
    <div className="menu-container">
      <h2 className="menu-title">Our Menu</h2>

      {activeFilter === "all" ? (
        <div className="category-cards">
          {[
            { type: "main", label: "Main Dishes", img: "main.png" },
            { type: "appetizer", label: "Appetizers", img: "appetizer.png" },
            { type: "drink", label: "Drinks", img: "drink.png" },
          ].map((cat) => (
            <div
              key={cat.type}
              className="category-card"
              style={{ backgroundImage: `url('/images/${cat.img}')` }}
              onClick={() => setActiveFilter(cat.type)}
            >
              <div className="overlay">
                <h3>{cat.label}</h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="filter-buttons">
          <button onClick={() => setActiveFilter("all")}>← Back</button>
        </div>
      )}

      <div className="menu-grid">
        {availableProducts.map((p) => (
          <div key={p.id} className="menu-card">
            <img
              src={getImageSrc(p.image)}
              alt={p.name}
              className="menu-image"
            />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="price">{p.price} €</p>
            <div className="menu-actions">
              <button onClick={() => addToCart(p)}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
