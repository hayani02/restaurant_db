const API_URL = "http://localhost:3000/api";

export const apiRequest = async ({
  endpoint,
  method = "GET",
  body = null,
  auth = false,
}) => {
  const headers = { "Content-Type": "application/json" };

  if (auth) {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user?.token;

    if (!token) throw new Error("Token is not valid");

    headers["x-auth-token"] = token; // 👈 التعديل هون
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
