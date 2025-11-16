import React from "react";
import "../assets/styles/components/footer.css";

const Footer = () => {
  const quickLinks = [
    {
      title: "Examination",
      links: [
        "Beyond Academics",
        "Covid-19 Counselling Cell",
        "Student Login",
        "Innovation",
        "Work With Us",
      ],
    },
    {
      title: "Exam Announcement",
      links: [
        "Sustainability",
        "Download Forms",
        "Tender & Vendor Registration",
        "Refund Policy",
        "Vikati Bharat@2047",
      ],
    },
    {
      title: "Local Use",
      links: [
        "Internal Quality Assurance Cell",
        "DPBN 2023",
        "Convocation",
        "Galgotias University Vision 2030",
      ],
    },
  ];

  const schools = [
    "School of Defence Technology",
    "School of Computer Science & Engineering",
    "School of Artificial Intelligence",
    "School of Medical and Allied Sciences",
    "School of Nursing",
    "School of Allied Health Sciences",
    "School of Medicine",
    "School of Education",
    "School of Life Long Learning",
    "Online Courses",
  ];

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-container">
          <div className="footer-column">
            <h3>Quick Links</h3>
            <div className="quick-links-grid">
              {quickLinks.map((section, index) => (
                <div key={index} className="links-section">
                  <h4>{section.title}</h4>
                  <ul>
                    {section.links.map((link, idx) => (
                      <li key={idx}>
                        <a href="#">{link}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-column">
            <h3>Schools</h3>
            <div className="schools-list">
              {schools.map((school, index) => (
                <a key={index} href="#">
                  {school}
                </a>
              ))}
            </div>
          </div>

          <div className="footer-column">
            <h3>Reach Us</h3>
            <div className="contact-info">
              <p>0120-4370000</p>
              <p>+91 9582847072</p>
              <p>admin@galgotiasuniversity.edu.in</p>
              <p className="address">
                Plot No.2, Sector 17-A Yamuna Expressway, Opposite Buddha
                International Circuit, Greater Noida, Gautam Buddh Nagar, Uttar
                Pradesh 203201
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container">
          <div className="copyright">
            © 2025 Copyrights Galgotias. All rights reserved.
          </div>
          <div className="footer-links">
            <a href="#">Committees</a>
            <a href="#">GU Vision Plan_2030</a>
            <a href="#">Study in India</a>
            <a href="#">Annual Report</a>
            <a href="#">Chat with an Ambassador</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
