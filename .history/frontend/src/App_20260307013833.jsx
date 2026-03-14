import { Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Menu from "./Pages/Menu";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Admin from "./Pages/Admin";
import About from "./Pages/About";
import Cart from "./Pages/Cart";
import Services from "./Pages/Services";
import Footer from "./Components/Footer";
import Landing from "./Pages/Landing";

function App() {
  return (
    <>
      <Header />
      <div className="main-content"></div>
      <Routes>
        <Route path="/menu" element={<Menu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/services" element={<Services />} />
        <Route path="/landing" element={<Landing />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
