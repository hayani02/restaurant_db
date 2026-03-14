import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const ordersData = await apiRequest({
      endpoint: "/orders",
      auth: true,
    });
    const productsData = await apiRequest({ endpoint: "/products" });

    setOrders(ordersData);
    setProducts(productsData);
  };

  if (!user || user.role !== "admin") return <h2>Access Denied</h2>;

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total_amount),
    0,
  );

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <div className="card">
        <h3>Total Orders: {orders.length}</h3>
        <h3>Total Products: {products.length}</h3>
        <h3>Total Revenue: € {totalRevenue}</h3>
      </div>

      <h3>Orders</h3>

      {orders.map((order) => (
        <div key={order.id} className="card">
          <p>Order ID: {order.id}</p>
          <p>User ID: {order.user_id}</p>
          <p>Total: € {order.total_amount}</p>
          <p>Status: {order.status}</p>

          <button onClick={() => setSelectedOrder(order.id)}>
            View Details
          </button>

          <button
            onClick={async () => {
              await apiRequest({
                endpoint: `/orders/${order.id}/status`,
                method: "PUT",
                auth: true,
                body: { status: "delivered" },
              });
              loadData();
            }}
          >
            Mark Delivered
          </button>
        </div>
      ))}

      {selectedOrder && (
        <OrderDetails
          orderId={selectedOrder}
          close={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
}

export default Admin;
