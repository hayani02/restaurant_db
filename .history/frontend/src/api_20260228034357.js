// frontend/src/api.js
const API_URL = "http://localhost:3000/api"; // لازم يكون نفس بورت الباك اند

export const apiRequest = async ({
  endpoint,
  method = "GET",
  body = null,
  auth = false,
}) => {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = localStorage.getItem("token");
    if (token) headers["x-auth-token"] = token; // مطابق للباك اند
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Server error" }));
    throw new Error(err.message || "Server error");
  }

  return res.json();
};
