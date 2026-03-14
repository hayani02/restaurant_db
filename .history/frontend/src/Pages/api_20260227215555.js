const API_URL = "http://localhost:3000/api";

export const apiRequest = async (
  endpoint,
  method = "GET",
  body = null,
  auth = false,
) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (auth) {
    headers["x-auth-token"] = localStorage.getItem("token");
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  return res.json();
};


return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-orange">
      <div className="container-fluid px-4">
        <Link className="navbar-brand fw-bold" to="/">
          FitStudio
        </Link> ivh isMatch " was ich weis kann viel machen "
