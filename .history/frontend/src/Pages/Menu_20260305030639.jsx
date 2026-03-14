import React from "react";
import "./Menu.css";

function Menu() {
  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.name === product.name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  return (
    <div className="menu-container">
      <h2 className="menu-title">Our Menu</h2>

      <div className="menu-grid">
        {/* Gemischtes Grill */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Gemischtes_Grill.png"
            alt="Gemischtes Grill"
            className="menu-image"
          />
          <h3>Gemischtes Grill</h3>
          <p>وصف الأكلة</p>
          <p className="price">12 €</p>
          <button
            onClick={() => addToCart({ name: "Gemischtes Grill", price: 12 })}
          >
            Add to Cart
          </button>
        </div>

        {/* Molokhia mit Reis */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Molokhia_mit_Reis.png"
            alt="Molokhia mit Reis"
            className="menu-image"
          />
          <h3>Molokhia mit Reis</h3>
          <p>وصف الأكلة</p>
          <p className="price">10 €</p>
          <button
            onClick={() => addToCart({ name: "Molokhia mit Reis", price: 10 })}
          >
            Add to Cart
          </button>
        </div>

        {/* Okra mit Reis */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Okra_mit_Reis.png"
            alt="Okra mit Reis"
            className="menu-image"
          />
          <h3>Okra mit Reis</h3>
          <p>وصف الأكلة</p>
          <p className="price">11 €</p>
          <button
            onClick={() => addToCart({ name: "Okra mit Reis", price: 11 })}
          >
            Add to Cart
          </button>
        </div>

        {/* Cola */}
        <div className="menu-card">
          <img
            src="http://localhost:5432/uploads/Cola.png"
            alt="Cola"
            className="menu-image"
          />
          <h3>Cola</h3>
          <p>مشروب غازي</p>
          <p className="price">2 €</p>
          <button onClick={() => addToCart({ name: "Cola", price: 2 })}>
            Add to Cart
          </button>
        </div>

        {/* أضف باقي الصور بنفس الطريقة */}
        {/* مثال: Ouzi, Gefüllte Weinblätter, Cordon Bleu ... */}
      </div>
    </div>
  );
}

export default Menu;
