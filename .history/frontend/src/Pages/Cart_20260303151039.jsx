import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // تعريف الدالة داخل useEffect لتجنب التحذيرات
    const fetchCart = async () => {
      try {
        const data = await apiRequest({ endpoint: "/cart", auth: true });
        setCartItems(data);
      } catch (err) {
        console.error(err);
        alert("Failed to load cart");
      }
    };

    fetchCart();
  }, []);

  const updateQuantity = async (id, quantity) => {
    if (quantity < 1) return;
    try {
      await apiRequest({
        endpoint: `/cart/${id}`,
        method: "PUT",
        auth: true,
        body: { quantity },
      });
      // إعادة جلب السلة بعد التعديل
      const data = await apiRequest({ endpoint: "/cart", auth: true });
      setCartItems(data);
    } catch (err) {
      console.error(err);
      alert("Failed to update quantity");
    }
  };

  const removeItem = async (id) => {
    try {
      await apiRequest({
        endpoint: `/cart/${id}`,
        method: "DELETE",
        auth: true,
      });
      // إعادة جلب السلة بعد الحذف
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
    <div>
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div key={item.id}>
              {item.name} - {item.price}€ x {item.quantity}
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
          ))}
          <hr />
          <h3>Total: {totalPrice}€</h3>
        </div>
      )}
    </div>
  );
}

export default Cart;
