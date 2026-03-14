import { useEffect, useState } from "react";
import { apiRequest } from "../api";
import "./Services.css"; // تأكد أن الـ CSS الجديد محفوظ هنا

function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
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
  }, []);

  return (
    <div className="services-container">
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
