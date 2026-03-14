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
  const [editingProduct, setEditingProduct] = useState(null);

  if (!user || user.role !== "admin")
    return <h2 className="access-denied">Access Denied</h2>;

  // جلب المنتجات من الـ API
  const fetchProducts = async () => {
    try {
      const data = await apiRequest({ endpoint: "/products" });
      setProducts(data);
    } catch (err) {
      console.error(err);
      alert("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // إضافة منتج جديد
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
      fetchProducts();
      setForm({
        name: "",
        description: "",
        price: "",
        stock: "",
        type: "main",
        image: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  // بدء التعديل على منتج
  const startEdit = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      type: product.type,
      image: product.image || "",
    });
  };

  // حفظ التعديلات
  const saveEdit = async () => {
    if (!editingProduct || (!editingProduct._id && !editingProduct.id)) {
      alert("Error: product ID is missing");
      return;
    }

    const productId = editingProduct._id || editingProduct.id;

    try {
      await apiRequest({
        endpoint: `/products/${productId}`,
        method: "PUT",
        auth: true,
        body: { ...form, price: Number(form.price), stock: Number(form.stock) },
      });
      alert("Product updated");
      setEditingProduct(null);
      fetchProducts();
      setForm({
        name: "",
        description: "",
        price: "",
        stock: "",
        type: "main",
        image: "",
      });
    } catch (err) {
      console.error(err);
      alert("Failed to update product");
    }
  };

  // حذف المنتج وإرساله للـ trash
  const deleteProductFront = (id) => {
    const productIndex = products.findIndex((p) => (p._id || p.id) === id);
    if (productIndex === -1) return;

    const productToTrash = products[productIndex];
    const newTrash = [...trash, productToTrash];
    setTrash(newTrash);
    localStorage.setItem("trash", JSON.stringify(newTrash));

    const newProducts = [...products];
    newProducts.splice(productIndex, 1);
    setProducts(newProducts);
  };

  // استعادة المنتج من trash
  const restoreProduct = (id) => {
    const index = trash.findIndex((p) => (p._id || p.id) === id);
    if (index === -1) return;

    const restored = trash[index];
    setProducts([...products, restored]);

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
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />
        <input
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="main">Main</option>
          <option value="appetizer">Appetizer</option>
          <option value="drink">Drink</option>
          <option value="dessert">Dessert</option>
        </select>

        {editingProduct ? (
          <div>
            <button className="admin-btn" onClick={saveEdit}>
              Save Changes
            </button>
            <button
              className="admin-btn"
              onClick={() => setEditingProduct(null)}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button className="admin-btn" onClick={addProduct}>
            Add Product
          </button>
        )}
      </div>

      <div className="products-grid">
        {products.map((p) => {
          const id = p._id || p.id;
          return (
            <div key={id} className="product-card">
              <div className="product-name">{p.name}</div>
              <div className="product-price">{p.price} €</div>
              <div className="product-description">{p.description}</div>
              <button className="admin-btn" onClick={() => startEdit(p)}>
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => deleteProductFront(id)}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>

      <div className="trash-container">
        <h3>Trash</h3>
        {trash.length === 0 && <p>Empty</p>}
        {trash.map((p) => {
          const id = p._id || p.id;
          return (
            <div key={id} className="trash-item">
              <span>{p.name}</span>
              <button onClick={() => restoreProduct(id)}>Restore</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Admin;
