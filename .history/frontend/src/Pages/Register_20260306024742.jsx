import { useState } from "react";
import { apiRequest } from "../api";
import "./Register.css";
import Register from "../frontend/src/Register.jsx";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const register = async () => {
    try {
      await apiRequest({
        endpoint: "/auth/register",
        method: "POST",
        body: form,
      });
      alert("Registered successfully");
      window.location.href = "/login"; // بعد التسجيل توجيه للـ Login
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="register-container">
      <h2>Register</h2>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button onClick={register}>Register</button>

      <div className="extra-links">
        Already have an account? <a href="/login">Login</a>
      </div>
    </div>
  );
}

export default Register;
