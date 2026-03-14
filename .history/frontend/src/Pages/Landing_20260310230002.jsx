import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/menu"); // الانتقال للصفحة الرئيسية
    }, 7000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="landing-container">
      <h1>أهلاً بكم في مطعم الحلبي</h1>

      <div className="landing-dishes">
        {sections.map((section) => (
          <div className="landing-card" key={section.id}>
            <img src={section.image} alt={section.name} />
            <h3>{section.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Landing;
