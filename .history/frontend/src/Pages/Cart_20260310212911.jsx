import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const getImageSrc = (image) => {
    if (!image) return "";
    return image.startsWith("http") ? image : `/images/${image}`;
  };

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        const cart = JSON.parse(localStorage.getItem("cart")) || [];
        const updatedCart = cart.filter((item) => item.id !== id);

        localStorage.setItem("cart", JSON.stringify(updatedCart));
        setCartItems(updatedCart);
        return;
      }

      try {
        const data = await apiRequest({ endpoint: "/cart" });
        setCartItems(data);
        console.log();
      } catch (err) {
        console.error(err);
        alert("Failed to load cart");
      }
    };

    fetchCart();
  }, []);

  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return;

    const token = localStorage.getItem("token");

    if (!token) {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      const updatedCart = cart.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      );

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      setCartItems(updatedCart);
      return;
    }

    try {
      await apiRequest({
        endpoint: `/cart/${id}`,
        method: "PUT",
        auth: true,
        body: { quantity },
      });

      const data = await apiRequest({ endpoint: "/cart", auth: true });
      setCartItems(data);
    } catch (err) {
      console.error(err);
      alert("Failed to update quantity");
    }
  };

  const removeItem = async (id) => {
    const token = localStorage.getItem("token");

    if (!token) {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const updatedCart = cart.filter((item) => item.id !== id);

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      setCartItems(updatedCart);
      return;
    }

    try {
      await apiRequest({
        endpoint: `/cart/${id}`,
        method: "DELETE",
        auth: true,
      });

      const data = await apiRequest({ endpoint: "/cart", auth: true });
      setCartItems(data);
    } catch (err) {
      console.error(err);
      alert("Failed to remove item");
    }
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
          /* زر الدفع */
          {cartItems.length > 0 && (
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
          )}
        </>
      )}
    </div>
  );
}

export default Cart;
