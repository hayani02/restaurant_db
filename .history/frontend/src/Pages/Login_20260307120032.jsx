import { useState } from "react";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("LOGIN RESPONSE:", data);

      if (!res.ok || !data.token) {
        alert(data.message || "Login failed");
        return;
      }

      // خزّن token و user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      // التحقق من وجود token
      if (!data.token) {
        alert("No token returned from server. Login failed.");
        console.error("Missing token in login response:", data);
        return;
      }

      // حفظ user و token
      localStorage.setItem("user", JSON.stringify(data.user));
      localStorage.setItem("token", data.token);

      // التوجيه حسب الدور
      if (data.user.role === "admin") {
        window.location.href = "/admin";
      } else {
        window.location.href = "/menu";
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Server error");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>

      <div className="extra-links">
        Don't have an account? <a href="/register">Register</a>
      </div>
      <div className="extra-links">
        Don't have an account? <a href="/register">Register</a>
      </div>
      <div className="extra-links">
        Don't have an account? <a href="/register">Register</a>
      </div>
    </div>
  );
}

export default Login;
