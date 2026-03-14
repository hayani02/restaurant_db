import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

const Landing = () => {
  const navigate = useNavigate();

  // بعد 2.5 ثانية، يذهب تلقائياً إلى الصفحة الرئيسية (Menu مثلاً)
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/menu"); // ضع رابط الصفحة الرئيسية هنا
    }, 25000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="landing-container">
      <h1>أهلاً بكم في مطعم الحلبي</h1>
    </div>
  );
};

export default Landing;
