import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import "../assets/styles/components/about.css";
import stanbg from "../assets/images/stanbg.jpg";
import bgImage from "../assets/images/bgimg.jpg";
const AboutPage = () => {
  return (
    <div className="about-page">
      <Header />
      <main className="about-content">
        <section
          className="about-hero hero-sectionAdmission"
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
          <div className="container">
            <h1 style={{color:"white"}}>Who We Are</h1>
          </div>
        </section>

        <section className="about-story">
          <div className="container">
            <div className="story-content">
              <p>
                From its founding in Uttar Pradesh, Galgotias University has
                been dedicated to educational excellence and innovation. We
                believe in fostering strong and resilient individuals who
                contribute meaningfully to society through knowledge, values,
                and practical solutions. With our commitment to academic rigor,
                we develop dedicated professionals across diverse disciplines.
              </p>

              <p>
                Our focus on innovation has produced graduates who excel in
                their fields, with many coming from distinguished backgrounds.
                We take pride in our cultural development initiatives that
                promote critical thinking, learning discussions, and thought
                leadership - preparing students to engage with the world as
                future leaders.
              </p>

              {/* <a href="#" className="learn-more-btn">
                Learn more
              </a> */}

              <button className="cta-button">Learn more</button>
            </div>

            <div className="story-image">
              {/* <img src="assets/images/stanbg.jpg" alt="Galgotias University Campus" />
               */}
              <img src={stanbg} alt="Galgotias University Campus" />
            </div>
          </div>
        </section>

        <section className="about-mission">
          <div className="container">
            <h2>Our Commitment</h2>
            <p>
              We have seen hundreds of students transform through their
              educational journey, discovering passion and purpose in their
              lives. As part of our commitment to modern education, we integrate
              science and technology with cultural values to develop globally
              competent individuals.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
