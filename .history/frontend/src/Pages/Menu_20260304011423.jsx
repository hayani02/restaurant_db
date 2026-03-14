import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Menu.css";

function Menu() {
  const [products, setProducts] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [trash, setTrash] = useState(
    JSON.parse(localStorage.getItem("trash")) || [],
  );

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

  const deleteProduct = (product) => {
    const newTrash = [...trash, product];
    setTrash(newTrash);
    localStorage.setItem("trash", JSON.stringify(newTrash));
  };

  const restoreProduct = (product) => {
    const newTrash = trash.filter((t) => t.id !== product.id);
    setTrash(newTrash);
    localStorage.setItem("trash", JSON.stringify(newTrash));
  };

  const availableProducts = products.filter(
    (p) => !trash.some((t) => t.id === p.id),
  );

  const filteredProducts =
    activeFilter === "all"
      ? availableProducts
      : availableProducts.filter((p) => p.type === activeFilter);

  const getImageSrc = (image) => {
    if (!image) return "";
    return image.startsWith("http") ? image : `/images/${image}`;
  };

  return (
    <div className="menu-container">
      <h2 className="menu-title">Our Menu</h2>

      {activeFilter === "all" ? (
        <div className="category-cards">
          <div
            className="category-card"
            style={{
              backgroundImage: "url('/images/main.jpg')",
            }}
            onClick={() => setActiveFilter("main")}
          >
            <div className="overlay">
              <h3>Main Dishes</h3>
            </div>
          </div>

          <div
            className="category-card"
            style={{
              backgroundImage: "url('/images/appetizer.jpg')",
            }}
            onClick={() => setActiveFilter("appetizer")}
          >
            <div className="overlay">
              <h3>Appetizers</h3>
            </div>
          </div>

          <div
            className="category-card"
            style={{
              backgroundImage: "url('/images/drink.jpg')",
            }}
            onClick={() => setActiveFilter("drink")}
          >
            <div className="overlay">
              <h3>Drinks</h3>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="filter-buttons">
            <button onClick={() => setActiveFilter("all")}>← Back</button>
          </div>

          <div className="menu-grid">
            {filteredProducts.map((p) => (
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
                  <button
                    className="delete-btn"
                    onClick={() => deleteProduct(p)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {trash.length > 0 && (
        <>
          <h2 className="menu-title">Trash</h2>
          <div className="menu-grid">
            {trash.map((p) => (
              <div key={p.id} className="menu-card">
                <img
                  src={getImageSrc(p.image)}
                  alt={p.name}
                  className="menu-image"
                />
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <p className="price">{p.price} €</p>
                <button onClick={() => restoreProduct(p)}>Restore</button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Menu;
