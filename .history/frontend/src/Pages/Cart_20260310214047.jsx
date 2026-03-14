import { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const getImageSrc = (image) => {
    if (!image) return "";
    return image.startsWith("http") ? image : `/images/${image}`;
  };

  // جلب السلة من localStorage سواء كان الضيف أو المسجل
  useEffect(() => {
    const localCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(localCart);
  }, []);

  // تعديل الكمية
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity } : item,
    );

    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // حذف عنصر
  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  // إضافة عنصر (مثال)
  const addItem = (product) => {
    const exists = cartItems.find((item) => item.id === product.id);
    let updatedCart;
    if (exists) {
      // زيادة الكمية إذا المنتج موجود
      updatedCart = cartItems.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
    } else {
      updatedCart = [...cartItems, { ...product, quantity: 1 }];
    }
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img
                className="cart-image"
                src={getImageSrc(item.image)}
                alt={item.name}
                style={{ width: "120px", height: "120px" }}
              />

              <div className="cart-info">
                <h4>{item.name}</h4>
                <p>{item.price}€</p>
              </div>

              <div className="cart-actions">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
                <span className="quantity">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <button
                  className="remove-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-total">Total: {totalPrice}€</div>

          <button
            className="checkout-btn"
            onClick={() => {
              setCartItems([]);
              localStorage.setItem("cart", JSON.stringify([]));
              alert("Payment made");
            }}
          >
            To Pay
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
