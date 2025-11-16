import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../assets/styles/components/campusLife.css";
import bgImage from "../assets/images/bgimg.jpg";
// Import images (make sure to add these to your project)
import sportsImg from "../assets/images/sports.png";
import transportImg from "../assets/images/transport.png";
import skillsImg from "../assets/images/skills.png";
import hostelImg from "../assets/images/hostel.jpg";
import librarysImg from "../assets/images/librarys.jpg";
import cafeteriaImg from "../assets/images/cafeteria.jpg";
//cmapuse facility imgs
import cmpf1 from "../assets/images/cmpf1.jpg";
import cmpf2 from "../assets/images/cmpf2.jpg";

const CampusLifePage = () => {
  const [activeTab, setActiveTab] = useState("sports");

  const facilities = [
    {
      id: "sports",
      title: "Sports Facilities",
      description: "World-class sports infrastructure for holistic development",
      image: sportsImg,
      features: [
        "Olympic-size swimming pool",
        "Cricket ground with turf wicket",
        "Indoor badminton & table tennis courts",
        "Basketball & volleyball courts",
        "Fully equipped gymnasium",
        "Annual inter-university tournaments",
      ],
    },
    {
      id: "transport",
      title: "Transportation",
      description: "Safe and convenient commuting options for all students",
      image: transportImg,
      features: [
        "Fleet of 50+ AC buses",
        "Coverage across NCR region",
        "GPS-tracked vehicles",
        "Late-night shuttle services",
        "Special routes for events",
        "Online tracking app",
      ],
    },
    {
      id: "skills",
      title: "Skill Development",
      description: "Beyond academics for career readiness",
      image: skillsImg,
      features: [
        "Center for Innovation & Entrepreneurship",
        "Industry certification programs",
        "Foreign language courses",
        "Leadership training workshops",
        "Career counseling services",
        "Technical skill bootcamps",
      ],
    },
    {
      id: "hostel",
      title: "Hostel Facilities",
      description: "Comfortable living spaces that feel like home",
      image: hostelImg,
      features: [
        "Separate boys & girls hostels",
        "AC and non-AC options",
        "24/7 security & CCTV",
        "High-speed WiFi",
        "Common recreation rooms",
        "Laundry & housekeeping",
      ],
    },
    {
      id: "library",
      title: "Library Resources",
      description: "Extensive knowledge repository for academic excellence",
      image: librarysImg,
      features: [
        "200,000+ books collection",
        "24/7 digital library access",
        "Study pods & group rooms",
        "International journals",
        "Thesis and dissertation archive",
        "Laptop lending program",
      ],
    },
    {
      id: "cafeteria",
      title: "Food & Dining",
      description: "Nutritious and diverse culinary options",
      image: cafeteriaImg,
      features: [
        "Multi-cuisine food court",
        "24/7 coffee shop",
        "Monthly themed dinners",
        "Hygiene certified kitchens",
        "Special dietary options",
        "Outdoor seating area",
      ],
    },
  ];

  return (
    <div className="campus-life-page">
      <Header />

      <main className="campus-life-content">
        {/* Hero Section */}
        <section
          className="campus-hero hero-sectionAdmission"
          style={{
            backgroundImage: `linear-gradient(rgba(26, 54, 93, 0.7), rgba(26, 54, 93, 0.7)), url(${bgImage})`,
            backgroundSize: "cover", // Ensures image covers the entire section
            backgroundRepeat: "no-repeat", // Prevents repeating
            backgroundPosition: "center", // Centers the image
            minHeight: "60vh", // Ensures the section has enough height
            width: "100%", // Takes full width
            display: "flex", // Helps center content
            alignItems: "center", // Vertically centers content
            justifyContent: "center", // Horizontally centers content
          }}
        >
          <div className="hero-background"></div>
          <div className="container">
            <h1 style={{color:"white"}}>Experience Campus Life</h1>
            <p className="hero-subtitle">
              Where learning meets vibrant community
            </p>
          </div>
        </section>

        {/* Facilities Navigation */}
        <section className="facilities-nav">
          <div className="container">
            <div className="facility-tabs">
              {facilities.map((facility) => (
                <button
                  key={facility.id}
                  className={`tab-btn ${
                    activeTab === facility.id ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(facility.id)}
                >
                  {facility.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Active Facility Display */}
        <section className="facility-showcase">
          <div className="container">
            {facilities.map((facility) => (
              <div
                key={facility.id}
                className={`facility-content ${
                  activeTab === facility.id ? "active" : ""
                }`}
              >
                <div className="facility-image">
                  <img src={facility.image} alt={facility.title} />
                </div>
                <div className="facility-details">
                  <h2>{facility.title}</h2>
                  <p className="facility-description">{facility.description}</p>
                  <ul className="facility-features">
                    {facility.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                  <a href="#" className="explore-btn">
                    Explore More →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Section */}
        <section className="campus-gallery">
          <div className="container">
            <h2>Campus Gallery</h2>
            <div className="gallery-grid">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="gallery-item">
                  <img
                    // src={`,${item}`}
                    // alt={`Campus facility ${item}`}
                    src={cmpf1}
                  />
                  <img src={cmpf2} alt="" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CampusLifePage;
