import React from "react";
import "../assets/styles/components/convocation.css";

const ConvocationBanner = () => {
  return (
    <section className="convocation-banner">
      <div className="convocation-content">
        <h2>Convocation 2024</h2>
        <p>Celebrating the achievements of our graduating class of 2024</p>
        <div className="convocation-cta">
          <button className="enquire-btn">Enquire Now</button>
          <button className="register-btn">Register Now</button>
        </div>
      </div>
      <div className="convocation-image">
        <img src="/images/convocation.jpg" alt="Convocation 2024" />
      </div>
    </section>
  );
};

export default ConvocationBanner;
