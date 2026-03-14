import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Landing.css";

// الأقسام مع الصور
const sections = [
  { id: 1, name: "أطباق رئيسية", image: "/images/main.png" },
  { id: 2, name: "مقبلات", image: "/images/appetizer.png" }, // ضع الصورة الفعلية
  { id: 3, name: "مشروبات", image: "/images/drink.png" },
  { id: 4, name: "حلويات", image: "/images/Desserts.png" },
];

const Landing = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/menu"); // الانتقال للصفحة الرئيسية بعد 7 ثواني
    }, 7000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="landing-container">
      <h1>أهلاً بكم في مطعم الحلبي</h1>
      <h1>
        يسرّنا أن نقدم لكم مجموعة من أشهر أطباقنا الشهية، المُحضّرة بأفضل
        المكونات وبنكهات مميزة ترضي جميع الأذواق. 🍽
      </h1>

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
