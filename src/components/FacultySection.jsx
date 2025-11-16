import React from "react";
import "../assets/styles/components/faculty.css";
import faculty1Img from "../assets/images/faculty1.jpg";
import faculty2Img from "../assets/images/faculty2.jpg";
import faculty3Img from "../assets/images/faculty3.jpg";
import faculty4Img from "../assets/images/faculty4.jpg";
import { FiArrowRight } from "react-icons/fi";
import { FaGlobe, FaUniversity, FaBook } from "react-icons/fa";

const FacultySection = () => {
  const facultyMembers = [
    {
      name: "Dr. Hamidreza Namazi",
      position: "Dean for Research Excellence",
      expertise: "Artificial Intelligence",
      experience: "14 Years",
      country: "Czech Republic",
      image: faculty1Img,
    },
    {
      name: "Dr. Bhumikka Gupta",
      position: "International Relations Mentor",
      expertise: "Global Education",
      experience: "20+ Years",
      country: "France",
      image: faculty2Img,
    },
    {
      name: "Prof. Richard James",
      position: "Distinguished Professor",
      expertise: "Quantum Computing",
      experience: "30 Years",
      country: "Australia",
      image: faculty3Img,
    },
    {
      name: "Dr. Yili Dautaj",
      position: "Professor of Practice",
      expertise: "International Law",
      experience: "8 Years",
      country: "United States",
      image: faculty4Img,
    },
    {
      name: "Dr. Hamidreza Namazi",
      position: "Dean for Research Excellence",
      expertise: "Artificial Intelligence",
      experience: "14 Years",
      country: "Czech Republic",
      image: faculty1Img,
    },
  ];

  return (
    <section className="faculty-section">
      <div className="section-header">
        <h2>Global Faculty Team</h2>
        <p className="section-subtitle">
          World-Class Academics Shaping Future Minds
        </p>
        <div className="header-decoration"></div>
      </div>

      <div className="faculty-grid">
        {facultyMembers.map((faculty, index) => (
          <div key={index} className="faculty-card">
            <div className="faculty-image-container">
              <div className="image-wrapper">
                <img
                  src={faculty.image}
                  alt={faculty.name}
                  className="faculty-image"
                  loading="lazy"
                />
                <div className="image-hover-effect"></div>
              </div>
              <div className="country-flag">
                <FaGlobe className="flag-icon" />
                <span>{faculty.country}</span>
              </div>
            </div>

            <div className="faculty-details">
              <h3>{faculty.name}</h3>
              <p className="position">{faculty.position}</p>

              <div className="expertise-info">
                <FaBook className="info-icon" />
                <span>{faculty.expertise}</span>
              </div>

              <div className="experience-info">
                <FaUniversity className="info-icon" />
                <span>{faculty.experience} Experience</span>
              </div>

              <button className="profile-button">
                View Full Profile <FiArrowRight className="arrow-icon" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FacultySection;
