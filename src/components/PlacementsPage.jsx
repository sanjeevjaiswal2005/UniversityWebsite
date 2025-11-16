import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../assets/styles/components/placement.css";

// Import images (add these to your assets)
// import placementHero from "../assets/images/placement-hero.jpg";
// import companyLogo1 from "../assets/images/companies/amazon.png";
// import companyLogo2 from "../assets/images/companies/microsoft.png";
// import companyLogo3 from "../assets/images/companies/google.png";
// import companyLogo4 from "../assets/images/companies/tcs.png";
// import companyLogo5 from "../assets/images/companies/infosys.png";
// import companyLogo6 from "../assets/images/companies/deloitte.png";

const PlacementsPage = () => {
  // Placement statistics data
  const placementStats = [
    { metric: "Highest Package", value: "₹42 LPA", icon: "💼" },
    { metric: "Average Package", value: "₹8.5 LPA", icon: "📊" },
    { metric: "Placement Rate", value: "96%", icon: "🎯" },
    { metric: "Companies Visited", value: "320+", icon: "🏢" },
  ];

  // Top recruiters data
  const topRecruiters = [
    { name: "Amazon", logo: companyLogo1, hires: 85 },
    { name: "Microsoft", logo: companyLogo2, hires: 62 },
    { name: "Google", logo: companyLogo3, hires: 45 },
    { name: "TCS", logo: companyLogo4, hires: 120 },
    { name: "Infosys", logo: companyLogo5, hires: 95 },
    { name: "Deloitte", logo: companyLogo6, hires: 78 },
  ];

  // Placement process steps
  const placementProcess = [
    {
      step: 1,
      title: "Registration",
      description: "Students register with the placement cell",
    },
    {
      step: 2,
      title: "Training",
      description: "Pre-placement training sessions",
    },
    {
      step: 3,
      title: "Company Presentations",
      description: "Recruiters present opportunities",
    },
    {
      step: 4,
      title: "Tests & Interviews",
      description: "Written tests and interview rounds",
    },
    {
      step: 5,
      title: "Job Offers",
      description: "Final selection and offers",
    },
  ];

  // Success stories
  const successStories = [
    {
      name: "Rahul Sharma",
      company: "Amazon",
      role: "SDE-I",
      package: "₹32 LPA",
      quote: "GU's training prepared me perfectly for technical interviews.",
    },
    {
      name: "Priya Patel",
      company: "Microsoft",
      role: "Product Manager",
      package: "₹28 LPA",
      quote: "The mock interviews gave me the confidence to excel.",
    },
  ];

  return (
    <div className="placements-page">
      <Header />

      <main className="placements-content">
        {/* Hero Section */}
        <section className="placements-hero">
          <div className="hero-background"></div>
          <div className="container">
            <h1>Placements & Careers</h1>
            <p className="hero-subtitle">
              Launching successful careers since 2011
            </p>
            <a href="#stats" className="hero-cta">
              View Placement Stats
            </a>
          </div>
        </section>

        {/* Statistics Section */}
        <section id="stats" className="placement-stats">
          <div className="container">
            <h2>Our Placement Records</h2>
            <p className="section-subtitle">Academic Year 2023-24</p>

            <div className="stats-grid">
              {placementStats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-icon">{stat.icon}</div>
                  <h3>{stat.value}</h3>
                  <p>{stat.metric}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Recruiters Section */}
        <section className="recruiters-section">
          <div className="container">
            <h2>Our Top Recruiters</h2>
            <p className="section-subtitle">
              300+ companies trust our graduates
            </p>

            <div className="recruiters-grid">
              {topRecruiters.map((recruiter, index) => (
                <div key={index} className="recruiter-card">
                  <div className="logo-container">
                    <img src={recruiter.logo} alt={recruiter.name} />
                  </div>
                  <div className="recruiter-info">
                    <h3>{recruiter.name}</h3>
                    <p>{recruiter.hires}+ hires</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Placement Process */}
        <section className="process-section">
          <div className="container">
            <h2>The Placement Process</h2>
            <p className="section-subtitle">
              How we prepare you for career success
            </p>

            <div className="process-steps">
              {placementProcess.map((step) => (
                <div key={step.step} className="process-step">
                  <div className="step-number">{step.step}</div>
                  <div className="step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="success-section">
          <div className="container">
            <h2>Success Stories</h2>
            <p className="section-subtitle">Hear from our placed students</p>

            <div className="stories-grid">
              {successStories.map((story, index) => (
                <div key={index} className="story-card">
                  <div className="quote-mark">"</div>
                  <p className="testimonial">{story.quote}</p>
                  <div className="alumni-info">
                    <h3>{story.name}</h3>
                    <p>
                      {story.role} at {story.company}
                    </p>
                    <p className="package">{story.package}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="placement-cta">
          <div className="container">
            <h2>Ready to Hire GU Talent?</h2>
            <p>
              Join our elite group of recruiters and access top-quality
              graduates
            </p>
            <div className="cta-buttons">
              <a href="#" className="cta-button primary">
                Register as Recruiter
              </a>
              <a href="#" className="cta-button secondary">
                View Student Profiles
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PlacementsPage;
