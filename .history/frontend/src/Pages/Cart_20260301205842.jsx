import { useEffect, useState } from "react";
import "../styles.css";
import { apiRequest } from "../api";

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
    await apiRequest({ endpoint: `/cart/${id}`, method: "DELETE", auth: true });
    fetchCart();
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              {item.name} - {item.price}€ x {item.quantity}
              <div>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <button onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <hr />
          <h3>Total: {totalPrice}€</h3>
        </div>
      )}
    </div>
  );
}

export default Cart;
