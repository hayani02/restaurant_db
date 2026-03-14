import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "../service.css";
function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    // تعريف الدالة داخل useEffect لتجنب التحذيرات
    const fetchServices = async () => {
      try {
        const data = await apiRequest({ endpoint: "/services" });
        setServices(data);
      } catch (err) {
        console.error(err);
        alert("Failed to load services");
      }
    };

    fetchServices();
  }, []); // [] يعني تعمل مرة واحدة عند mount

  return (
    <div>
      <h2>Our Services</h2>
      {services.length === 0 ? (
        <p>No services available</p>
      ) : (
        <ul>
          {services.map((service) => (
            <li key={service.id}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Services;
