import { useEffect, useState, useRef } from "react";
import { apiRequest } from "../api";
import "./Menu.css";

function Menu() {
  const [products, setProducts] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [trash, setTrash] = useState(
    JSON.parse(localStorage.getItem("trash")) || [],
  );

  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || [],
  );

  const cartRef = useRef(null); // للانتقال للسلة عند الضغط على 🛒

  useEffect(() => {
    apiRequest({ endpoint: "/products" }).then(setProducts);
  }, []);

  const addToCart = (product) => {
    const newCart = [...cart];
    const existing = newCart.find((item) => item.id === product.id);

    if (existing) existing.quantity += 1;
    else newCart.push({ ...product, quantity: 1 });

    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    alert(`${product.name} تمت إضافته إلى السلة!`);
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
    <div className="hero-section menu-container">
      {/* العنوان + أيقونة السلة */}
      <h2 className="menu-title">
        Our Menu
        <span
          style={{ cursor: "pointer", marginLeft: "15px", fontSize: "28px" }}
          onClick={() => cartRef.current.scrollIntoView({ behavior: "smooth" })}
        >
          🛒
        </span>
      </h2>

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
                  {localStorage.getItem("role") === "admin" && (
                    <button
                      className="delete-btn"
                      onClick={() => deleteProduct(p)}
                    >
                      Delete
                    </button>
                  )}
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

      {/* ==========================
          قسم السلة
      ========================= */}
      <div className="cart-container" ref={cartRef}>
        <h2>السلة</h2>
        {cart.length === 0 && <p className="empty-cart">السلة فارغة</p>}
        {cart.map((item, idx) => (
          <div key={idx} className="cart-item">
            <h3>{item.name}</h3>
            <p>الكمية: {item.quantity}</p>
            <p>السعر: {item.price} €</p>
            <button
              className="remove-btn"
              onClick={() => {
                const newCart = cart.filter((_, i) => i !== idx);
                setCart(newCart);
                localStorage.setItem("cart", JSON.stringify(newCart));
              }}
            >
              حذف
            </button>
          </div>
        ))}
        <div className="cart-total">
          الإجمالي: {cart.reduce((sum, i) => sum + i.price * i.quantity, 0)} €
        </div>
      </div>
    </div>
  );
}

export default Menu;
