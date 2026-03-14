import { apiRequest } from "../api";

function Cart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const checkout = async () => {
    try {
      await apiRequest({
        endpoint: "/orders",
        method: "POST",
        auth: true,
        body: {
          items: cart.map((item) => ({
            product_id: item.id,
            quantity: item.quantity,
          })),
        },
      });

      alert("Order created successfully");
      localStorage.removeItem("cart");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h2>Cart</h2>
      {cart.map((item) => (
        <div key={item.id}>
          {item.name} - {item.price} €
        </div>
      ))}
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}

export default Cart;
