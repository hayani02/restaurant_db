import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/menu"); // انتقل تلقائياً للصفحة الرئيسية
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="landing-container">
      <h1>أهلاً بكم في مطعم الحلبي</h1>
    </div>
  );
};

export default Landing;
