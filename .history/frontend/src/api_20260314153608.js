const API_URL = "http://localhost:3000/api/products";

export const apiRequest = async ({
  endpoint,
  method = "GET",
  body = null,
  auth = false,
}) => {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const token = localStorage.getItem("token");
    if (!token) throw new Error("Token is not valid");
    headers["x-auth-token"] = token;
  }

  const options = { method, headers };
  if (body && method !== "GET") options.body = JSON.stringify(body);

  const res = await fetch(`${API_URL}${endpoint}`, options);

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: "Server error" }));
    throw new Error(err.message || "Server error");
  }

  return res.json();
};
