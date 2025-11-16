import React from "react";
import "../assets/styles/components/placements.css";
import { FiArrowRight } from "react-icons/fi";
import {
  FaChartLine,
  FaMoneyBillWave,
  FaUserTie,
  FaMedal,
} from "react-icons/fa";

const PlacementSection = () => {
  const stats = [
    {
      icon: <FaUserTie className="stat-icon" />,
      value: "1200+",
      label: "Top Recruiters",
      color: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
    },
    {
      icon: <FaMoneyBillWave className="stat-icon" />,
      value: "₹1.5Cr",
      label: "Highest Package",
      color: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
    },
    {
      icon: <FaChartLine className="stat-icon" />,
      value: "₹5.4LPA",
      label: "Average Package",
      color: "linear-gradient(135deg, #f12711 0%, #f5af19 100%)",
    },
    {
      icon: <FaMedal className="stat-icon" />,
      value: "98%",
      label: "Placement Rate",
      color: "linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)",
    },
  ];

  const companies = [
    { name: "Microsoft", logo: "/images/companies/microsoft.png" },
    { name: "Amazon", logo: "/images/companies/amazon.png" },
    { name: "Google", logo: "/images/companies/google.png" },
    { name: "Adobe", logo: "/images/companies/adobe.png" },
    { name: "Tata", logo: "/images/companies/tata.png" },
    { name: "Infosys", logo: "/images/companies/infosys.png" },
    { name: "IBM", logo: "/images/companies/ibm.png" },
    { name: "Accenture", logo: "/images/companies/accenture.png" },
  ];

  return (
    <section className="placement-section">
      <div className="placement-container">
        {/* Animated Header */}
        <div className="placement-header">
          <h2 className="header-title">
            <span className="title-gradient">Career Excellence</span> at
            Galgotias
          </h2>
          <p className="header-subtitle">
            Where ambition meets opportunity with industry-leading placements
          </p>
          <div className="header-decoration">
            <div className="decoration-line"></div>
            <div className="decoration-dot"></div>
            <div className="decoration-line"></div>
          </div>
        </div>

        {/* Glowing Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-card"
              style={{ "--stat-color": stat.color }}
            >
              <div className="stat-icon-container">{stat.icon}</div>
              <div className="stat-content">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Company Showcase */}
        <div className="companies-showcase">
          <h3 className="showcase-title">Our Esteemed Recruiting Partners</h3>
          <div className="company-logos">
            {companies.map((company, index) => (
              <div
                key={index}
                className="company-logo-container"
                data-tooltip={company.name}
              >
                <img
                  src={company.logo}
                  alt={company.name}
                  className="company-logo"
                  loading="lazy"
                />
                <div className="logo-hover-effect"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Animated CTA */}
        <div className="placement-cta">
          <button className="cta-button">
            <span>Explore Placement Records</span>
            <FiArrowRight className="arrow-icon" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PlacementSection;
