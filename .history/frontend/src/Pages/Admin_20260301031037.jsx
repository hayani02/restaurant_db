import { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    type: "main",
  }));

  // حماية الصفحة: إذا مش admin
  if (!user || user.role !== "admin") return <h2>Access Denied</h2>;

  // جلب المنتجات
  const fetchProducts = async () => {
    const data = await apiRequest({ endpoint: "/products" });
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // إضافة منتج
  const addProduct = async () => {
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
    fetchProducts(); // تحديث القائمة بعد الإضافة
  };

  // حذف منتج
  const deleteProduct = async (id) => {
    await apiRequest({
      endpoint: `/products/${id}`,
      method: "DELETE",
      auth: true,
    });
    alert("Product deleted");
    fetchProducts(); // تحديث القائمة بعد الحذف
  };

  return (
    <div>
      <h2>Admin Panel</h2>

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

      <button onClick={addProduct}>Add Product</button>

      <hr />

      {products.map((p) => (
        <div key={p.id}>
          {p.name} - {p.price} €
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Admin;