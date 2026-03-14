import { useState } from "react";
import { apiRequest } from "../api";
import "../styles.css";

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
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register</h2>
        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button onClick={register}>Register</button>
      </div>
    </div>
  );
}

export default Register;
