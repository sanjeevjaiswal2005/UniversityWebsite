import React from "react";
import "../assets/styles/components/hero.css";
import bgImage from "../assets/images/bgimg.jpg";

const HeroSection = () => {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage: `linear-gradient(rgba(26, 54, 93, 0.7), rgba(26, 54, 93, 0.7)), url(${bgImage})`,
      }}
    >
      <div className="hero-content">
        <h1>SCHOOLS AT HYPER CLOUD UNIVERSITY</h1>
        <h2>Excellence is what we strive to achieve</h2>
        <button className="cta-button">Find The Program</button>
      </div>
    </section>
  );
};

export default HeroSection;
