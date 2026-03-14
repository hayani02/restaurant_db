import React from "react";
import "./AddToCart.css";

export const AddToCart = ({ product }) => {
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

    // إنشاء toast
    const toast = document.createElement("div");
    toast.innerText = `${product.name} added to cart!`;
    toast.className = "toast-notification"; // فقط الكلاس الأساسي
    document.body.appendChild(toast);

    // إزالة الـ toast بعد 1.5 ثانية
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 1500);
  };

  return (
    <button className="add-to-cart-btn" onClick={handleAddToCart}>
      Add to Cart
    </button>
  );
};
