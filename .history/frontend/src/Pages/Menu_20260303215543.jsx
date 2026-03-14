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

  // حذف المنتج (ينقل للسلة المؤقتة - trash)
  const deleteProduct = (product) => {
    const newTrash = [...trash, product];
    setTrash(newTrash);
    localStorage.setItem("trash", JSON.stringify(newTrash));
  };

  // استرجاع المنتج من trash
  const restoreProduct = (product) => {
    const newTrash = trash.filter((t) => t.id !== product.id);
    setTrash(newTrash);
    localStorage.setItem("trash", JSON.stringify(newTrash));
  };

  // المنتجات المتاحة للعرض (استبعد المحذوفة)
  const availableProducts = products.filter(
    (p) => !trash.some((t) => t.id === p.id),
  );

  const filteredProducts =
    activeFilter === "all"
      ? availableProducts
      : availableProducts.filter((p) => p.type === activeFilter);

  return (
    <div className="menu-container">
      <h2 className="menu-title">Our Menu</h2>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        <button
          className={activeFilter === "all" ? "active" : ""}
          onClick={() => setActiveFilter("all")}
        >
          All
        </button>
        <button
          className={activeFilter === "main" ? "active" : ""}
          onClick={() => setActiveFilter("main")}
        >
          Main
        </button>
        <button
          className={activeFilter === "appetizer" ? "active" : ""}
          onClick={() => setActiveFilter("appetizer")}
        >
          Appetizer
        </button>
        <button
          className={activeFilter === "drink" ? "active" : ""}
          onClick={() => setActiveFilter("drink")}
        >
          Drink
        </button>
      </div>

      {/* Main Menu Grid */}
      <div className="menu-grid">
        {filteredProducts.map((p) => (
          <div key={p.id} className="menu-card">
            <img
              src={`/images/${p.image}`}
              alt={p.name}
              className="menu-image"
            />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="price">{p.price} €</p>
            <div className="menu-actions">
              <button onClick={() => addToCart(p)}>Add to Cart</button>
              <button className="delete-btn" onClick={() => deleteProduct(p)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Trash Section */}
      <h2 className="menu-title">Trash</h2>
      <div className="menu-grid">
        {trash.map((p) => (
          <div key={p.id} className="menu-card">
            <img
              src={`/images/${p.image}`}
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
    </div>
  );
}

export default Menu;
