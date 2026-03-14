import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Pages/Login";
import Admin from "./Pages/Admin";
import User from "./Pages/User";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import Menu from ".Pages/Meno";
import { apiRequest } from "../api";

function App() {
    
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user" element={<User />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/menu" element={<Menu />} />
      </Routes>
    </BrowserRouter>
    useEffect(() => {
  const fetchProducts = async () => {
    const res = await fetch("http://localhost:3000/api/products");
    const data = await res.json();
    setProducts(data);
  };

  fetchProducts();
}, []);
  );
}

export default App;
