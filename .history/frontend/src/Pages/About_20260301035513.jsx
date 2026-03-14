import React, { useEffect, useState } from "react";
import { apiRequest } from "../api";

function About() {
  const [services, setServices] = useState([]);

  // جلب الخدمات من الباك إند
  const fetchServices = async () => {
    try {
      const data = await apiRequest({ endpoint: "/services" });
      setServices(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        lineHeight: "1.7",
        maxWidth: "800px",
        margin: "auto",
      }}
    >
      <h1 style={{ color: "#b22222" }}>مرحبا بكم في مطعم حلبي</h1>

      <p>
        منذ تأسيسه، يهدف <strong>مطعم حلبي</strong> إلى تقديم تجربة طعام أصيلة
        تجمع بين نكهات المطبخ الحلبي الأصيل وجودة الخدمة العصرية. نحن نؤمن أن كل
        وجبة تُحضّر بحب تصبح ذكرى لا تُنسى.
      </p>

      <p>
        استمتعوا بأشهى الأطباق التقليدية من{" "}
        <strong>المزة الحلبيّة، الكبة، الفتة، والشاورما الطازجة</strong>، مع
        تشكيلة واسعة من المشروبات والحلويات التي تُبرز أصالة المطبخ السوري.
      </p>

      <p>
        سواء اخترتم الجلوس في مطعمنا أو طلب التوصيل إلى منزلكم، نعدكم بتجربة
        مليئة بالنكهات الغنية والأجواء الدافئة.
      </p>

      <p>
        تصفحوا قائمتنا الرائعة عبر صفحة{" "}
        <a
          href="/menu"
          style={{ color: "#b22222", textDecoration: "underline" }}
        >
          القائمة
        </a>
        واستمتعوا بكل ما نقدمه لكم من أطباق تحكي قصة المطبخ الحلبي الأصيل.
      </p>

      <p style={{ fontStyle: "italic", marginTop: "20px" }}>
        مطعم حلبي – حيث يلتقي التراث الحلبي مع شغف الطهي.
      </p>

      <hr style={{ margin: "40px 0" }} />

      <h2 style={{ color: "#b22222" }}>خدماتنا</h2>
      {services.length === 0 ? (
        <p>لا توجد خدمات متاحة حالياً</p>
      ) : (
        <ul>
          {services.map((service) => (
            <li key={service.id} style={{ marginBottom: "15px" }}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default About;
