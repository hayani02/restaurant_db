import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Admin.css";

function Admin() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [products, setProducts] = useState([]);
  const [trash, setTrash] = useState(
    JSON.parse(localStorage.getItem("trash")) || [],
  );
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    type: "main",
    image: "",
  });

  if (!user || user.role !== "admin")
    return <h2 className="access-denied">Access Denied</h2>;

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
  }, []);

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
      const data = await apiRequest({ endpoint: "/products" });
      setProducts(data);
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  // حذف المنتج من الواجهة فقط ونقله للسلة
  const deleteProductFront = (id) => {
    const productIndex = products.findIndex((p) => p.id === id);
    if (productIndex === -1) return;

    const productToTrash = products[productIndex];

    const newTrash = [...trash, productToTrash];
    setTrash(newTrash);
    localStorage.setItem("trash", JSON.stringify(newTrash));

    const newProducts = [...products];
    newProducts.splice(productIndex, 1);
    setProducts(newProducts);
  };

  // استرجاع المنتج من السلة للواجهة
  const restoreProduct = (id) => {
    const index = trash.findIndex((p) => p.id === id);
    if (index === -1) return;

    const restored = trash[index];
    const newProducts = [...products, restored];
    setProducts(newProducts);

    const newTrash = [...trash];
    newTrash.splice(index, 1);
    setTrash(newTrash);
    localStorage.setItem("trash", JSON.stringify(newTrash));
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
            <button
              className="delete-btn"
              onClick={() => deleteProductFront(p.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div className="trash-container">
        <h3>Trash</h3>
        {trash.length === 0 && <p>Empty</p>}
        {trash.map((p) => (
          <div key={p.id} className="trash-item">
            <span>{p.name}</span>
            <button onClick={() => restoreProduct(p.id)}>Restore</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
