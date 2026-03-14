import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Admin.css";

function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    type: "main",
  });

  if (!user || user.role !== "admin")
    return <h2 className="access-denied">Access Denied</h2>;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await apiRequest({ endpoint: "/products" });
        setProducts(data);
      } catch (err) {
        console.error(err);
        alert("Failed to load products");
      }
    };

    fetchProducts();
  }, []); // [] يعني تعمل مرة واحدة عند mount

  const addProduct = async () => {
    try {
      await apiRequest({
        endpoint: "/products",
        method: "POST",
        auth: true,
        body: {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock),
        },
      });
      alert("Product added");
      // إعادة جلب المنتجات بعد الإضافة
      const data = await apiRequest({ endpoint: "/products" });
      setProducts(data);
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  const deleteProduct = async (id) => {
    try {
      await apiRequest({
        endpoint: `/products/${id}`,
        method: "DELETE",
        auth: true,
      });
      alert("Product deleted");
      // إعادة جلب المنتجات بعد الحذف
      const data = await apiRequest({ endpoint: "/products" });
      setProducts(data);
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="admin-container">
      <h2 className="admin-title">Admin Panel</h2>

      <div className="admin-form">
        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Description"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          placeholder="Price"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Stock"
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <select onChange={(e) => setForm({ ...form, type: e.target.value })}>
          <option value="main">Main</option>
          <option value="appetizer">Appetizer</option>
          <option value="drink">Drink</option>
        </select>

        <button className="admin-btn" onClick={addProduct}>
          Add Product
        </button>
      </div>

      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <div className="product-name">{p.name}</div>
            <div className="product-price">{p.price} €</div>
            <button className="delete-btn" onClick={() => deleteProduct(p.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
