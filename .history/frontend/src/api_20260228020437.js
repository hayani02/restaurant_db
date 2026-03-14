const API_URL = "http://localhost:3000/api";

export const apiRequest = async ({
  endpoint,
  method = "GET",
  body = null,
  auth = false,
}) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (auth) {
    const token = localStorage.getItem("token");
    if (token) {
      headers["x-auth-token"] = token; // ✅ مطابق للباك اند
    }
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message);
  }

  return res.json();
};
