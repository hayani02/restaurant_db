const API_URL = "http://localhost:3000/auth/api";

export const apiRequest = async ({
  endpoint,
  method = "GET",
  body = null,
  auth = false,
}) => {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem("token");
  headers["x-auth-token"] = token;

  if (auth) {
    const token = localStorage.getItem("token");

    if (!token) throw new Error("Token is not valid");

    headers["x-auth-token"] = token;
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
