import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    try {
      const data = await apiRequest({ endpoint: "/cart", auth: true });
      setCartItems(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load cart");
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return;
    await apiRequest({
      endpoint: `/cart/${id}`,
      method: "PUT",
      auth: true,
      body: { quantity },
    });
    fetchCart();
  };

  const removeItem = async (id) => {
    await apiRequest({
      endpoint: `/cart/${id}`,
      method: "DELETE",
      auth: true,
    });
    fetchCart();
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div className="cart-container">
      <h2 className="cart-title">Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <div className="cart-content">
          {cartItems.map((item) => (
            <div className="cart-card" key={item.id}>
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p>
                  {item.price}€ x {item.quantity}
                </p>
              </div>

              <div className="cart-actions">
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>

                <button
                  className="qty-btn"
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

          <div className="cart-total">
            <h3>Total: {totalPrice}€</h3>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
