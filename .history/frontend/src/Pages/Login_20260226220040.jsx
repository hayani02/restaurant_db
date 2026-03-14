import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css"; // ✅ استيراد صحيح

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin() {
    const res = await fetch("http://localhost:3000/auth/user/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim(), password }),
    });

    const data = await res.json();

    localStorage.setItem("token", data.token);
    if (data.user.role === "admin") navigate("/admin");
    else navigate("/user");
  }

  return (
    <div className="loginContainer">
      <div className="loginBox">
        <h2>Login</h2>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;
