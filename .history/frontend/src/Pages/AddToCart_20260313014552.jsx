import React, { useState } from "react";
import "./AddToCart.css";

export const AddToCart = ({ product }) => {
  const [toastMessage, setToastMessage] = useState("");

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item.id === product.id);
    let updatedCart;

    if (existing) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      updatedCart = [
        ...cart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        },
      ];
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // إظهار الرسالة
    setToastMessage(`${product.name} added to cart!`);
    setTimeout(() => setToastMessage(""), 1500); // تختفي بعد 1.5 ثانية
  };

  return (
    <>
      <button className="add-to-cart-btn" onClick={handleAddToCart}>
        Add to Cart
      </button>
      {toastMessage && <div className="toast-notification">{toastMessage}</div>}
    </>
  );
};
