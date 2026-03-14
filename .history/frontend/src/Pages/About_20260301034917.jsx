import React from "react";

function About() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>About Us</h2>
      <p>
        Welcome to our restaurant! We offer a variety of delicious meals,
        drinks, and appetizers. Our mission is to provide high-quality food with
        excellent service in a comfortable environment.
      </p>
      <p>
        Our team is dedicated to making your dining experience enjoyable and
        memorable. We value our customers and strive to improve our menu and
        services continuously.
      </p>
      <p>
        Visit our <a href="/menu">Menu</a> to explore our offerings or{" "}
        <a href="/services">Services</a> to learn more.
      </p>
    </div>
  );
}

export default About;
